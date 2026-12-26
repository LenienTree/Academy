import { NextResponse } from 'next/server';
import { checkCoupon } from '@/lib/coupons';
import { createOrder, getCashfreeMode, isCashfreeConfigured } from '@/lib/payments/cashfree';
import { randomCode } from '@/lib/randomCode';
import { getOpenBatches, loadCourse } from '@/lib/register/loadCourse';
import { getQuote } from '@/lib/register/pricing';
import { validateCheckout, type CheckoutErrors } from '@/lib/register/validate';
import { createAdminClient, isAdminClientConfigured } from '@/lib/supabase/admin';

function invalid(errors: CheckoutErrors) {
  return NextResponse.json({ errors }, { status: 400 });
}

/** Saves the registration, then opens a Cashfree order for the amount worked out here. */
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const { values, errors } = validateCheckout(body && typeof body === 'object' ? body : {});
    if (Object.keys(errors).length > 0) return invalid(errors);

    if (!isCashfreeConfigured() || !isAdminClientConfigured()) {
      console.error('Checkout is off: set CASHFREE_APP_ID, CASHFREE_SECRET_KEY and SUPABASE_SERVICE_ROLE_KEY.');
      return NextResponse.json(
        { message: 'Online payment is not available right now. Please try again later.' },
        { status: 503 }
      );
    }

    const course = await loadCourse(values.course_slug);
    if (!course) return invalid({ course_slug: 'Choose a valid course.' });

    const batches = await getOpenBatches(course);
    if (batches.length > 0 && !batches.some((b) => b.id === values.batch_id)) {
      return invalid({ batch_id: 'Choose a batch.' });
    }

    let couponPriceInr: number | null = null;
    if (values.coupon_code) {
      const coupon = await checkCoupon(values.coupon_code);
      if (!coupon.ok) return invalid({ coupon_code: coupon.message });
      couponPriceInr = coupon.finalPriceInr;
    }

    const quote = getQuote(values.payment_option, couponPriceInr);
    const id = crypto.randomUUID();
    const compactId = id.replaceAll('-', '');
    const orderId = `lta_${compactId}`;

    const { error } = await createAdminClient()
      .from('registrations')
      .insert({
        id,
        registration_code: `LTA-${new Date().getFullYear()}-${randomCode(6)}`,
        course_slug: course.slug,
        program_slug: 'live-classes',
        course_id: course.courseId,
        batch_id: batches.length > 0 ? values.batch_id : null,
        full_name: values.full_name,
        email: values.email,
        phone: values.phone,
        college_or_company: values.college,
        city_state: values.city_state || null,
        applicant_role: values.applicant_role,
        payment_plan: values.payment_option,
        coupon_code: values.coupon_code || null,
        total_fee_inr: quote.totalInr,
        amount_inr: quote.payNowInr,
        balance_due_inr: quote.balanceInr,
        payment_mode: 'cashfree',
        payment_status: 'pending_payment',
        cashfree_order_id: orderId,
      });
    if (error) throw new Error(`Could not save registration: ${error.message}`);

    const order = await createOrder({
      orderId,
      amountInr: quote.payNowInr,
      customer: {
        id: compactId,
        name: values.full_name,
        email: values.email,
        phone: values.phone,
      },
      origin: process.env.SITE_URL?.replace(/\/$/, '') || new URL(request.url).origin,
    });

    return NextResponse.json({
      paymentSessionId: order.payment_session_id,
      mode: getCashfreeMode(),
    });
  } catch (err) {
    console.error('Checkout failed:', err);
    return NextResponse.json(
      { message: 'We could not start your payment. You have not been charged. Please try again.' },
      { status: 500 }
    );
  }
}
