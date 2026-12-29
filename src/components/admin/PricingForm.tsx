'use client';

import React, { useState, useTransition } from 'react';
import { updatePricing } from '@/app/admin/pricing/actions';
import { formatInr, type Pricing } from '@/lib/register/pricing';

const FIELDS: { name: keyof Pricing; label: string }[] = [
  { name: 'courseInr', label: 'Course fee (₹)' },
  { name: 'preRegisterInr', label: 'Pre-registration amount (₹)' },
];

export function PricingForm({ pricing }: { pricing: Pricing }) {
  const [form, setForm] = useState({
    courseInr: String(pricing.courseInr),
    preRegisterInr: String(pricing.preRegisterInr),
  });
  const [error, setError] = useState('');
  const [saved, setSaved] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setSaved('');
    const next = {
      courseInr: Number(form.courseInr),
      preRegisterInr: Number(form.preRegisterInr),
    };
    startTransition(async () => {
      const result = await updatePricing(next);
      if (result.error) setError(result.error);
      else {
        setSaved(
          `Saved: ${formatInr(next.courseInr)}, or ${formatInr(next.preRegisterInr)} to pre-register. The website can take a minute or two to show it.`
        );
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <div className="grid gap-1">
        <h2 className="text-2xl">Pricing</h2>
        <p className="text-sm text-[#5D5B62]">
          These amounts apply to every live course. Saving changes the real website. Payments already
          started keep their old amount.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {FIELDS.map(({ name, label }) => (
          <div key={name} className="grid gap-1.5">
            <label htmlFor={name} className="text-xs font-semibold uppercase tracking-wider">
              {label}
            </label>
            <input
              id={name}
              type="number"
              required
              min={1}
              step={1}
              value={form[name]}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, [name]: e.target.value }));
                setSaved('');
              }}
              className="w-full px-3 py-2 bg-white border border-[#19181D] text-base outline-none focus:border-[#FE6500]"
            />
          </div>
        ))}
      </div>

      <p className="text-sm text-[#5D5B62]">
        A counsellor ID sets its own final course price, so it does not move with the course fee. An
        ID stops working if its price is not below the course fee.
      </p>

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      {saved && (
        <p role="status" className="text-sm font-semibold">
          {saved}
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={isPending}
          className="px-5 py-2.5 bg-[#FE6500] border border-[#19181D] text-sm font-semibold cursor-pointer disabled:opacity-50"
        >
          {isPending ? 'Saving…' : 'Save prices'}
        </button>
      </div>
    </form>
  );
}
