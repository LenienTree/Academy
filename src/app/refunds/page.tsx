import type { Metadata } from 'next';
import { connection } from 'next/server';
import { PolicyPage, PolicySection } from '@/components/common/PolicyPage';
import { SUPPORT_EMAIL } from '@/data/academyData';
import { getPricing } from '@/lib/pricingStore';
import { formatInr } from '@/lib/register/pricing';

export const metadata: Metadata = {
  title: 'Refunds and Cancellations | Lenienttree Academy',
  description: 'When Lenienttree Academy refunds course payments, and how long it takes.',
};

export default async function RefundsPage() {
  await connection();
  const pricing = await getPricing();

  return (
    <PolicyPage title="Refunds and Cancellations" updated="27 December 2026">
      <PolicySection title="If you cancel">
        <p>
          The {formatInr(pricing.preRegisterInr)} pre-registration payment holds your seat and is not
          refundable. Full course payments are also not refundable. Please read the syllabus and
          check any batch dates shown before you pay.
        </p>
      </PolicySection>

      <PolicySection title="If we cancel a batch">
        <p>You get back everything you paid for that batch.</p>
      </PolicySection>

      <PolicySection title="How refunds are paid">
        <p>
          Refunds go back to the payment method you used. They usually arrive within 5 to 10 working
          days, depending on your bank.
        </p>
      </PolicySection>

      <PolicySection title="If a payment fails">
        <p>
          If money left your account but your registration is not confirmed, do not pay again. Email{' '}
          <a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>
            {SUPPORT_EMAIL}
          </a>{' '}
          with the date, the amount and the phone number you used, and we will check it.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
