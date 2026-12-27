import 'server-only';
import type { CashfreeOrder } from '@/lib/payments/cashfree';
import type { RegistrationRecord } from '@/types/database';

export type Registration = Omit<
  RegistrationRecord,
  'payment_status' | 'paid_at' | 'created_at' | 'updated_at'
>;

/**
 * Every Cashfree order carries the whole registration, so a payment can always be matched to its
 * student, even when the database is not set up yet or could not be reached.
 * Cashfree allows 10 tags, each 1 to 255 plain English characters long; validate.ts makes sure of it.
 */
export function toOrderTags(registration: Registration): Record<string, string> {
  const tags: Record<string, string | null | undefined> = {
    registration_code: registration.registration_code,
    course: registration.course_slug,
    batch_id: registration.batch_id,
    payment_plan: registration.payment_plan,
    balance_due_inr: String(registration.balance_due_inr),
    full_name: registration.full_name,
    college: registration.college_or_company,
    applicant_role: registration.applicant_role,
    city_state: registration.city_state,
    coupon_code: registration.coupon_code,
  };
  return Object.fromEntries(
    Object.entries(tags).filter((tag): tag is [string, string] => Boolean(tag[1]))
  );
}

/**
 * Rebuilds the registration from its order, without the database's own course_id.
 * Null for orders that this site did not create.
 */
export function registrationFromOrder(order: CashfreeOrder): Registration | null {
  const id = /^lta_([0-9a-f]{8})([0-9a-f]{4})([0-9a-f]{4})([0-9a-f]{4})([0-9a-f]{12})$/
    .exec(order.order_id)
    ?.slice(1)
    .join('-');
  const tags = order.order_tags;
  if (!id || !tags?.registration_code) return null;

  const amountInr = Number(order.order_amount);
  const balanceInr = Number(tags.balance_due_inr);
  return {
    id,
    registration_code: tags.registration_code,
    course_slug: tags.course,
    program_slug: 'live-classes',
    batch_id: tags.batch_id ?? null,
    full_name: tags.full_name,
    email: order.customer_details.customer_email,
    phone: order.customer_details.customer_phone,
    college_or_company: tags.college,
    city_state: tags.city_state ?? null,
    applicant_role: tags.applicant_role,
    payment_plan: tags.payment_plan === 'full' ? 'full' : 'preregister',
    coupon_code: tags.coupon_code ?? null,
    total_fee_inr: amountInr + balanceInr,
    amount_inr: amountInr,
    balance_due_inr: balanceInr,
    payment_mode: 'cashfree',
    cashfree_order_id: order.order_id,
  };
}
