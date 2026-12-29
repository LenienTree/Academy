'use client';

import React, { useEffect, useState } from 'react';
import { LockKeyhole } from 'lucide-react';
import { onReturnFromCashfree, openCashfree } from '@/lib/payments/openCashfree';
import {
  formatInr,
  getQuote,
  type PaymentOption,
  type Pricing,
} from '@/lib/register/pricing';
import {
  APPLICANT_ROLES,
  validateCheckout,
  type CheckoutErrors,
  type CheckoutInput,
} from '@/lib/register/validate';

interface CheckoutFormProps {
  courseSlug: string;
  pricing: Pricing;
  /** Shows the counsellor ID field. */
  acceptsCoupons: boolean;
  batches: { id: string; name: string; startDate: string; schedule: string }[];
}

type DetailField = 'full_name' | 'email' | 'phone' | 'college' | 'city_state';

const DETAIL_FIELDS: {
  name: DetailField;
  label: string;
  type: string;
  autoComplete: string;
  placeholder: string;
  wide?: boolean;
}[] = [
  { name: 'full_name', label: 'Full name', type: 'text', autoComplete: 'name', placeholder: 'e.g. Ananya Nair', wide: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'you@example.com' },
  { name: 'phone', label: 'WhatsApp number', type: 'tel', autoComplete: 'tel', placeholder: '98765 43210' },
  { name: 'college', label: 'College or organization', type: 'text', autoComplete: 'organization', placeholder: 'e.g. CUSAT', wide: true },
  { name: 'city_state', label: 'City and state (optional)', type: 'text', autoComplete: 'address-level2', placeholder: 'e.g. Kochi, Kerala' },
];

const INPUT_CLASS =
  'w-full min-h-11 px-3 py-2 bg-white border border-[#19181D] text-base outline-none focus:border-[#FE6500] focus:ring-1 focus:ring-[#FE6500]';
const LABEL_CLASS = 'text-xs font-semibold uppercase tracking-wide';

function formatDate(value: string): string {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <span id={id} role="alert" className="text-sm text-red-700">
      {message}
    </span>
  );
}

export function CheckoutForm({ courseSlug, pricing, acceptsCoupons, batches }: CheckoutFormProps) {
  const [details, setDetails] = useState({
    full_name: '',
    email: '',
    phone: '',
    college: '',
    city_state: '',
    applicant_role: 'Student',
    batch_id: batches[0]?.id ?? '',
  });
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [formError, setFormError] = useState('');
  const [couponInput, setCouponInput] = useState('');
  const [coupon, setCoupon] = useState<{ code: string; finalPriceInr: number } | null>(null);
  const [isCheckingCoupon, setIsCheckingCoupon] = useState(false);
  const [payingWith, setPayingWith] = useState<PaymentOption | null>(null);

  useEffect(() => onReturnFromCashfree(() => setPayingWith(null)), []);

  const preregister = getQuote(pricing, 'preregister', coupon?.finalPriceInr);
  const full = getQuote(pricing, 'full', coupon?.finalPriceInr);
  const isBusy = payingWith !== null || isCheckingCoupon;

  const setDetail = (name: keyof typeof details, value: string) => {
    setDetails((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const setCouponError = (message: string) =>
    setErrors((prev) => ({ ...prev, coupon_code: message }));

  const applyCoupon = async (event: React.FormEvent) => {
    event.preventDefault();
    const code = couponInput.trim();
    if (!code) return setCouponError('Enter the ID your counsellor gave you.');

    setErrors((prev) => ({ ...prev, coupon_code: undefined }));
    setIsCheckingCoupon(true);
    try {
      const response = await fetch('/api/coupons/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      const result = await response.json();
      if (result.ok) {
        setCoupon({ code: result.code, finalPriceInr: result.finalPriceInr });
        setCouponInput('');
      } else {
        setCouponError(result.message);
      }
    } catch {
      setCouponError('We could not check this ID. Please try again.');
    } finally {
      setIsCheckingCoupon(false);
    }
  };

  const pay = async (option: PaymentOption) => {
    setFormError('');
    const payload = {
      ...details,
      course_slug: courseSlug,
      coupon_code: coupon?.code ?? '',
      payment_option: option,
      shown_amount_inr: (option === 'full' ? full : preregister).payNowInr,
    };
    const { errors: found } = validateCheckout(payload);
    if (couponInput.trim()) {
      found.coupon_code = 'Press Apply to use this ID, or clear it.';
    }
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setPayingWith(option);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (response.ok) {
        // The buttons stay disabled while the browser leaves for Cashfree.
        await openCashfree(result.paymentSessionId, result.mode);
        return;
      }
      const serverErrors: Partial<Record<keyof CheckoutInput, string>> = result.errors ?? {};
      setErrors(serverErrors);
      if (serverErrors.coupon_code) setCoupon(null);
      setFormError(result.message ?? 'Please check the highlighted details.');
    } catch {
      setFormError('We could not open the payment page. Check your connection and try again.');
    }
    setPayingWith(null);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] items-start">
      <section className="grid gap-5 sm:grid-cols-2 p-5 sm:p-7 bg-[#EBDBCD] border border-[#19181D]">
        <h2 className="sm:col-span-2 text-2xl">Your details</h2>

        {DETAIL_FIELDS.map((field) => (
          <div key={field.name} className={`grid gap-1.5 content-start ${field.wide ? 'sm:col-span-2' : ''}`}>
            <label htmlFor={field.name} className={LABEL_CLASS}>
              {field.label}
            </label>
            <input
              id={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              placeholder={field.placeholder}
              value={details[field.name]}
              onChange={(e) => setDetail(field.name, e.target.value)}
              aria-invalid={Boolean(errors[field.name])}
              aria-describedby={`${field.name}-error`}
              className={INPUT_CLASS}
            />
            <FieldError id={`${field.name}-error`} message={errors[field.name]} />
          </div>
        ))}

        <div className="grid gap-1.5 content-start">
          <label htmlFor="applicant_role" className={LABEL_CLASS}>
            You are a
          </label>
          <select
            id="applicant_role"
            value={details.applicant_role}
            onChange={(e) => setDetail('applicant_role', e.target.value)}
            className={INPUT_CLASS}
          >
            {Object.entries(APPLICANT_ROLES).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {batches.length > 0 ? (
          <div className="sm:col-span-2 grid gap-1.5">
            <label htmlFor="batch_id" className={LABEL_CLASS}>
              Batch
            </label>
            <select
              id="batch_id"
              value={details.batch_id}
              onChange={(e) => setDetail('batch_id', e.target.value)}
              aria-invalid={Boolean(errors.batch_id)}
              aria-describedby="batch_id-error"
              className={INPUT_CLASS}
            >
              {batches.map((batch) => (
                <option key={batch.id} value={batch.id}>
                  {[batch.name, formatDate(batch.startDate), batch.schedule].filter(Boolean).join(' · ')}
                </option>
              ))}
            </select>
            <FieldError id="batch_id-error" message={errors.batch_id} />
          </div>
        ) : (
          <p className="sm:col-span-2 text-sm text-[#5D5B62]">
            The next batch dates are coming soon. We will contact you to confirm yours.
          </p>
        )}
      </section>

      <section className="grid gap-5 p-5 sm:p-7 border border-[#19181D] lg:sticky lg:top-24">
        <h2 className="text-2xl">Payment</h2>

        <dl className="grid gap-2 text-sm">
          <div className="flex justify-between">
            <dt>Course fee</dt>
            <dd className={coupon ? 'line-through text-[#5D5B62]' : ''}>{formatInr(pricing.courseInr)}</dd>
          </div>
          {coupon && (
            <div className="flex justify-between items-center gap-3">
              <dt>
                Counsellor ID <b className="font-mono">{coupon.code}</b>{' '}
                <button
                  type="button"
                  onClick={() => setCoupon(null)}
                  disabled={isBusy}
                  className="underline text-[#5D5B62] cursor-pointer"
                >
                  Remove
                </button>
              </dt>
              <dd>−{formatInr(pricing.courseInr - full.totalInr)}</dd>
            </div>
          )}
          <div className="flex justify-between items-baseline pt-3 border-t border-[#19181D]/20">
            <dt className="font-semibold">Total</dt>
            <dd className="font-serif text-3xl leading-none" aria-live="polite">
              {formatInr(full.totalInr)}
            </dd>
          </div>
        </dl>

        {acceptsCoupons && !coupon && (
          <form onSubmit={applyCoupon} className="grid gap-1.5" noValidate>
            <label htmlFor="coupon_code" className={LABEL_CLASS}>
              Counsellor ID (optional)
            </label>
            <div className="flex gap-2">
              <input
                id="coupon_code"
                type="text"
                autoComplete="off"
                autoCapitalize="characters"
                maxLength={32}
                value={couponInput}
                onChange={(e) => {
                  setCouponInput(e.target.value.toUpperCase());
                  setErrors((prev) => ({ ...prev, coupon_code: undefined }));
                }}
                aria-invalid={Boolean(errors.coupon_code)}
                aria-describedby="coupon_code-error"
                className={`${INPUT_CLASS} min-w-0 font-mono`}
              />
              <button type="submit" disabled={isBusy} className="btn line flex-none disabled:opacity-50">
                {isCheckingCoupon ? 'Checking…' : 'Apply'}
              </button>
            </div>
            <FieldError id="coupon_code-error" message={errors.coupon_code} />
          </form>
        )}

        <div className="grid gap-3 pt-1">
          <div className="flex items-center gap-3 p-3 bg-white border border-[#19181D]/25">
            <LockKeyhole size={20} aria-hidden="true" className="flex-none" />
            <span className="grid text-sm">
              <b className="font-semibold">Secure payment by Cashfree</b>
              <span className="text-[#5D5B62]">UPI, cards, net banking, wallets and EMI</span>
            </span>
          </div>
          <button type="button" onClick={() => pay('full')} disabled={isBusy} className="btn disabled:opacity-50">
            {payingWith === 'full' ? 'Opening payment…' : `Pay in full · ${formatInr(full.payNowInr)}`}
          </button>
          <button type="button" onClick={() => pay('preregister')} disabled={isBusy} className="btn line disabled:opacity-50">
            {payingWith === 'preregister'
              ? 'Opening payment…'
              : `Pre-register · ${formatInr(preregister.payNowInr)}`}
          </button>
          <span className="text-xs text-[#5D5B62]">
            Pre-registering leaves {formatInr(preregister.balanceInr)} to pay before classes begin.
          </span>
          <span className="text-xs text-[#5D5B62]">
            By paying, you agree to the{' '}
            <a href="/terms" target="_blank" className="underline">
              Terms and Conditions
            </a>
            . Payments are{' '}
            <a href="/refunds" target="_blank" className="underline">
              not refundable
            </a>{' '}
            unless we cancel your batch.
          </span>
          <FieldError id="form-error" message={formError} />
        </div>
      </section>
    </div>
  );
}
