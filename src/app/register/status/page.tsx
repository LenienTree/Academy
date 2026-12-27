import Link from 'next/link';
import { connection } from 'next/server';
import type { Metadata } from 'next';
import { RetryPayment } from '@/components/register/RetryPayment';
import { getCashfreeMode } from '@/lib/payments/cashfree';
import { getPayment, recordPayment, type Payment } from '@/lib/payments/payment';
import { COURSES_DATA, type CourseSlug } from '@/lib/register/courses';
import { formatInr } from '@/lib/register/pricing';

export const metadata: Metadata = {
  title: 'Payment status | Lenienttree Academy',
  robots: { index: false },
};

function Shell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="max-w-2xl mx-auto px-6 py-14 min-h-[60vh]">
      <div className="grid gap-6 p-6 sm:p-9 bg-[#EBDBCD] border border-[#19181D]">
        <h1 className="text-4xl sm:text-5xl leading-none tracking-tight">{title}</h1>
        {children}
      </div>
    </main>
  );
}

export default async function PaymentStatusPage({
  searchParams,
}: {
  searchParams: Promise<{ order_id?: string | string[] }>;
}) {
  await connection();
  const { order_id: orderId } = await searchParams;

  let payment: Payment | null = null;
  if (typeof orderId === 'string' && /^lta_[0-9a-f]{32}$/.test(orderId)) {
    try {
      payment = await getPayment(orderId);
    } catch (err) {
      console.error('Payment status check failed:', err);
      return (
        <Shell title="We are still checking.">
          <p>
            We could not confirm your payment just now. If money left your account, do not pay
            again. Check back in a few minutes.
          </p>
          <div>
            <a className="btn" href={`/register/status?order_id=${orderId}`}>
              Check again
            </a>
          </div>
        </Shell>
      );
    }
  }

  if (!payment) {
    return (
      <Shell title="Payment not found.">
        <p>This link does not match a registration.</p>
        <div>
          <Link className="btn" href="/register">
            See all courses
          </Link>
        </div>
      </Shell>
    );
  }

  // Cashfree has the final word on a payment, so a database problem must not hide it.
  // The webhook tries the save again.
  await recordPayment(payment).catch((err) => console.error('Payment not recorded:', err));

  const { registration, isPaid, order } = payment;
  const courseTitle =
    COURSES_DATA[registration.course_slug as CourseSlug]?.title ?? registration.course_slug;

  if (!isPaid) {
    const canRetry = order.order_status === 'ACTIVE';
    return (
      <Shell title="Payment not completed.">
        <p>
          Your registration for {courseTitle} is not confirmed yet. If money left your account, do
          not pay again. Check back in a few minutes.
        </p>
        <div className="flex flex-wrap gap-3">
          {canRetry ? (
            <RetryPayment sessionId={order.payment_session_id} mode={getCashfreeMode()} />
          ) : (
            <Link className="btn" href={`/register/course/${registration.course_slug}/checkout`}>
              Register again
            </Link>
          )}
          <a className="btn line" href={`/register/status?order_id=${orderId}`}>
            Check again
          </a>
        </div>
      </Shell>
    );
  }

  const rows = [
    ['Registration code', registration.registration_code],
    ['Course', courseTitle],
    ['Paid', formatInr(registration.amount_inr)],
    ...(registration.balance_due_inr > 0
      ? [['Balance before classes begin', formatInr(registration.balance_due_inr)]]
      : []),
  ];

  return (
    <Shell title={registration.balance_due_inr > 0 ? 'You are pre-registered.' : 'You are registered.'}>
      <p>Your payment went through. Save your registration code.</p>
      <dl className="border-t border-[#19181D]/25">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 py-3 border-b border-[#19181D]/25">
            <dt className="text-sm text-[#5D5B62]">{label}</dt>
            <dd className="font-semibold text-right">{value}</dd>
          </div>
        ))}
      </dl>
      <div>
        <Link className="btn line" href="/">
          Back to home
        </Link>
      </div>
    </Shell>
  );
}
