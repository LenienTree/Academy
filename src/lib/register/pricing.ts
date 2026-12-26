/** Full price of every live course, before any coupon. */
export const COURSE_PRICE_INR = 12500;

/** Paid today to pre-register. The rest is due before classes begin. */
export const PRE_REGISTER_INR = 1000;

/** Matches the check on the coupons table. */
export const COUPON_CODE_PATTERN = /^[A-Z0-9-]{3,32}$/;

export type PaymentOption = 'preregister' | 'full';

export interface Quote {
  totalInr: number;
  payNowInr: number;
  balanceInr: number;
}

/** A coupon replaces the course price; it does not subtract from it. */
export function getQuote(option: PaymentOption, couponPriceInr?: number | null): Quote {
  const totalInr = couponPriceInr ?? COURSE_PRICE_INR;
  const payNowInr = option === 'preregister' ? PRE_REGISTER_INR : totalInr;
  return { totalInr, payNowInr, balanceInr: totalInr - payNowInr };
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
