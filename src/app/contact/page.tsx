import type { Metadata } from 'next';
import Link from 'next/link';
import { PolicyPage, PolicySection } from '@/components/common/PolicyPage';
import { SUPPORT_EMAIL } from '@/data/academyData';

export const metadata: Metadata = {
  title: 'Contact Us | Lenienttree Academy',
  description: 'How to reach Lenienttree Academy about courses, registration and payments.',
};

export default function ContactPage() {
  return (
    <PolicyPage title="Contact Us">
      <PolicySection title="Email">
        <p>
          <a className="text-lg font-semibold underline" href={`mailto:${SUPPORT_EMAIL}`}>
            {SUPPORT_EMAIL}
          </a>
        </p>
        <p>Write to us about courses, batches, registration or payments.</p>
      </PolicySection>

      <PolicySection title="Asking about a payment?">
        <p>
          Include your registration code, or the name, email and phone number you registered with.
          Never send card numbers, PINs or OTPs.
        </p>
      </PolicySection>

      <PolicySection title="Before you write">
        <p>
          See the{' '}
          <Link className="underline" href="/refunds">
            Refunds and Cancellations
          </Link>{' '}
          and{' '}
          <Link className="underline" href="/terms">
            Terms and Conditions
          </Link>{' '}
          pages.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
