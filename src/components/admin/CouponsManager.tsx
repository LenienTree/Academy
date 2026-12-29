'use client';

import React, { useState, useTransition } from 'react';
import { createCoupon, setCouponActive } from '@/app/admin/coupons/actions';
import { randomCode } from '@/lib/randomCode';
import { formatInr, type Pricing } from '@/lib/register/pricing';

export interface CouponRow {
  id: string;
  code: string;
  finalPriceInr: number;
  maxUses: number | null;
  paidCount: number;
  expiresOn: string | null;
  isExpired: boolean;
  isActive: boolean;
}

const EMPTY_FORM = { code: '', price: '8500', expiresOn: '', maxUses: '' };
const INPUT_CLASS =
  'w-full px-3 py-2 bg-white border border-[#19181D] text-sm outline-none focus:border-[#FE6500]';
const LABEL_CLASS = 'text-xs font-semibold uppercase tracking-wider';

function getStatus(coupon: CouponRow): string {
  if (!coupon.isActive) return 'Off';
  if (coupon.isExpired) return 'Expired';
  if (coupon.maxUses !== null && coupon.paidCount >= coupon.maxUses) return 'Used up';
  return 'Active';
}

export function CouponsManager({ coupons, pricing }: { coupons: CouponRow[]; pricing: Pricing }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState('');
  const [isPending, startTransition] = useTransition();

  const setField = (name: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [name]: value }));

  const handleCreate = (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    startTransition(async () => {
      const result = await createCoupon({
        code: form.code,
        finalPriceInr: Number(form.price),
        expiresOn: form.expiresOn,
        maxUses: Number(form.maxUses),
      });
      if (result.error) setError(result.error);
      else setForm(EMPTY_FORM);
    });
  };

  const handleToggle = (coupon: CouponRow) => {
    setError('');
    startTransition(async () => {
      const result = await setCouponActive(coupon.id, !coupon.isActive);
      if (result.error) setError(result.error);
    });
  };

  const handleCopy = async (coupon: CouponRow) => {
    await navigator.clipboard.writeText(coupon.code);
    setCopiedId(coupon.id);
  };

  return (
    <div className="grid gap-7">
      <div className="grid gap-1">
        <h2 className="text-2xl">Counsellor IDs</h2>
        <p className="text-sm text-[#5D5B62]">
          A counsellor ID changes the {formatInr(pricing.courseInr)} course fee to the price you set.
          Changes here go live straight away.
        </p>
      </div>

      <form onSubmit={handleCreate} className="grid sm:grid-cols-2 gap-4 p-5 border border-[#19181D]/25">
        <div className="sm:col-span-2 grid gap-1.5">
          <label htmlFor="coupon-code" className={LABEL_CLASS}>
            Counsellor ID
          </label>
          <div className="flex gap-2">
            <input
              id="coupon-code"
              required
              maxLength={32}
              value={form.code}
              onChange={(e) => setField('code', e.target.value.toUpperCase())}
              placeholder="Type an ID or generate one"
              className={`${INPUT_CLASS} font-mono`}
            />
            <button
              type="button"
              onClick={() => setField('code', `LT-${randomCode(8)}`)}
              className="flex-none px-4 py-2 border border-[#19181D] text-xs font-semibold cursor-pointer hover:bg-[#EBDBCD]"
            >
              Generate
            </button>
          </div>
        </div>

        <div className="sm:col-span-2 grid gap-1.5">
          <label htmlFor="coupon-price" className={LABEL_CLASS}>
            Course price with this ID (₹)
          </label>
          <input
            id="coupon-price"
            type="number"
            required
            min={pricing.preRegisterInr}
            max={pricing.courseInr - 1}
            value={form.price}
            onChange={(e) => setField('price', e.target.value)}
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid gap-1.5">
          <label htmlFor="coupon-expiry" className={LABEL_CLASS}>
            Last day (optional)
          </label>
          <input
            id="coupon-expiry"
            type="date"
            value={form.expiresOn}
            onChange={(e) => setField('expiresOn', e.target.value)}
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid gap-1.5">
          <label htmlFor="coupon-uses" className={LABEL_CLASS}>
            Maximum uses (optional)
          </label>
          <input
            id="coupon-uses"
            type="number"
            min={1}
            value={form.maxUses}
            onChange={(e) => setField('maxUses', e.target.value)}
            placeholder="Unlimited"
            className={INPUT_CLASS}
          />
        </div>

        {error && (
          <p role="alert" className="sm:col-span-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={isPending}
            className="px-5 py-2.5 bg-[#FE6500] border border-[#19181D] text-sm font-semibold cursor-pointer disabled:opacity-50"
          >
            {isPending ? 'Saving…' : 'Create ID'}
          </button>
        </div>
      </form>

      {coupons.length === 0 ? (
        <p className="p-6 text-center text-sm text-[#5D5B62] border border-dashed border-[#19181D]/30">
          No counsellor IDs yet. Create the first one above.
        </p>
      ) : (
        <div className="overflow-x-auto border border-[#19181D]/25">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#EBDBCD] text-xs uppercase tracking-wider">
              <tr>
                {['ID', 'Price', 'Paid uses', 'Last day', 'Status', ''].map((heading) => (
                  <th key={heading} scope="col" className="px-4 py-2.5 font-semibold whitespace-nowrap">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#19181D]/15">
              {coupons.map((coupon) => (
                <tr key={coupon.id}>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="font-mono font-semibold">{coupon.code}</span>{' '}
                    <button
                      type="button"
                      onClick={() => handleCopy(coupon)}
                      aria-label={`Copy ${coupon.code}`}
                      className="underline text-xs text-[#5D5B62] cursor-pointer"
                    >
                      {copiedId === coupon.id ? 'Copied' : 'Copy'}
                    </button>
                  </td>
                  <td className="px-4 py-3">{formatInr(coupon.finalPriceInr)}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {coupon.paidCount} of {coupon.maxUses ?? 'unlimited'}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">{coupon.expiresOn ?? 'None'}</td>
                  <td className="px-4 py-3">{getStatus(coupon)}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleToggle(coupon)}
                      disabled={isPending}
                      aria-label={`Turn ${coupon.isActive ? 'off' : 'on'} ${coupon.code}`}
                      className="underline whitespace-nowrap cursor-pointer disabled:opacity-50"
                    >
                      {coupon.isActive ? 'Turn off' : 'Turn on'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
