import type { Metadata } from 'next';
import { connection } from 'next/server';
import Link from 'next/link';
import { PolicyPage, PolicySection } from '@/components/common/PolicyPage';
import { SUPPORT_EMAIL } from '@/data/academyData';
import { getPricing } from '@/lib/pricingStore';
import { formatInr } from '@/lib/register/pricing';

export const metadata: Metadata = {
  title: 'Terms and Conditions | Lenienttree Academy',
  description: 'The terms for registering and paying for a Lenienttree Academy course.',
};

export default async function TermsPage() {
  await connection();
  const pricing = await getPricing();

  return (
    <PolicyPage title="Terms and Conditions" updated="28 December 2026">
      <PolicySection title="1. What these terms cover">
        <p>
          These terms apply when you register or pay for a Lenienttree Academy course on this
          website. By paying, you agree to them.
        </p>
      </PolicySection>

      <PolicySection title="2. Courses">
        <p>
          Each course page shows what the course covers, how long it runs and how it is taught. Batch
          dates and class times are shown when you register. If the next batch has no date yet, we
          will contact you to confirm it.
        </p>
      </PolicySection>

      <PolicySection title="3. Fees">
        <p>
          The course fee is {formatInr(pricing.courseInr)}. You can pay it in full, or pay{' '}
          {formatInr(pricing.preRegisterInr)} to pre-register and the balance before classes begin. All
          prices are in Indian rupees. The checkout page shows your exact total before you pay.
        </p>
      </PolicySection>

      <PolicySection title="4. Counsellor IDs">
        <p>
          Our counsellor may give you an ID that lowers your course fee. Enter it at checkout to see
          your price. You can use one ID per registration. An ID can expire or reach its limit. If you
          pre-register with an ID, your balance is worked out from the lower price.
        </p>
      </PolicySection>

      <PolicySection title="5. Payments">
        <p>
          Payments are handled by Cashfree Payments. You enter your card, UPI or bank details on
          Cashfree&apos;s page, not on this website. Your registration is confirmed once Cashfree
          confirms your payment.
        </p>
      </PolicySection>

      <PolicySection title="6. Refunds and cancellations">
        <p>
          Payments are not refundable unless we cancel your batch. See{' '}
          <Link className="underline" href="/refunds">
            Refunds and Cancellations
          </Link>
          .
        </p>
      </PolicySection>

      <PolicySection title="7. Your details">
        <p>
          Give us correct contact details. We use them to run your registration and to contact you
          about your course.
        </p>
      </PolicySection>

      <PolicySection title="8. Changes to these terms">
        <p>
          We may update these terms. The version on this page when you pay is the one that applies to
          your registration.
        </p>
      </PolicySection>

      <PolicySection title="9. Law">
        <p>These terms follow the laws of India. The courts in Ernakulam, Kerala handle disputes.</p>
      </PolicySection>

      <PolicySection title="10. Questions">
        <p>
          Email{' '}
          <a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
