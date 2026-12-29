export interface Pricing {
  /** Full price of every live course, before any coupon. */
  courseInr: number;
  /** Paid today to pre-register. The rest is due before classes begin. */
  preRegisterInr: number;
}

/** Used until an admin saves prices at /admin/pricing. */
export const DEFAULT_PRICING: Pricing = { courseInr: 12500, preRegisterInr: 1000 };

export function isValidPricing(value: unknown): value is Pricing {
  const { courseInr, preRegisterInr } = (value ?? {}) as Partial<Pricing>;
  return (
    Number.isSafeInteger(courseInr) &&
    Number.isSafeInteger(preRegisterInr) &&
    preRegisterInr! >= 1 &&
    preRegisterInr! < courseInr!
  );
}

/** Whether a coupon's final price can be used with these prices. */
export function isCouponPrice(pricing: Pricing, priceInr: number): boolean {
  return (
    Number.isInteger(priceInr) &&
    priceInr >= pricing.preRegisterInr &&
    priceInr < pricing.courseInr
  );
}

/** Matches the check on the coupons table. */
export const COUPON_CODE_PATTERN = /^[A-Z0-9-]{3,32}$/;

export type PaymentOption = 'preregister' | 'full';

export interface Quote {
  totalInr: number;
  payNowInr: number;
  balanceInr: number;
}

/** A coupon replaces the course price; it does not subtract from it. */
export function getQuote(
  pricing: Pricing,
  option: PaymentOption,
  couponPriceInr?: number | null
): Quote {
  const totalInr = couponPriceInr ?? pricing.courseInr;
  const payNowInr = option === 'preregister' ? pricing.preRegisterInr : totalInr;
  return { totalInr, payNowInr, balanceInr: totalInr - payNowInr };
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
