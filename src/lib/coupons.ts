import 'server-only';
import { createAdminClient, isAdminClientConfigured } from '@/lib/supabase/admin';
import { COUPON_CODE_PATTERN, COURSE_PRICE_INR, PRE_REGISTER_INR } from '@/lib/register/pricing';

// On the website, a coupon code is called a "counsellor ID".

export type CouponResult =
  | { ok: true; code: string; finalPriceInr: number }
  | { ok: false; message: string };

const NOT_VALID: CouponResult = { ok: false, message: 'This counsellor ID is not valid.' };

export function acceptsCoupons(): boolean {
  return Boolean(process.env.COUNSELLOR_IDS) || isAdminClientConfigured();
}

/** Reads COUNSELLOR_IDS, "ID=course price" pairs split by commas. It works without the database. */
function getPriceFromSettings(code: string): number | null {
  const pairs = (process.env.COUNSELLOR_IDS ?? '').split(',').map((pair) => pair.split('='));
  const price = Number(pairs.find(([id]) => id.trim().toUpperCase() === code)?.[1]);
  const isUsable = Number.isInteger(price) && price >= PRE_REGISTER_INR && price < COURSE_PRICE_INR;
  return isUsable ? price : null;
}

export async function checkCoupon(rawCode: string): Promise<CouponResult> {
  const code = rawCode.trim().toUpperCase();
  if (!COUPON_CODE_PATTERN.test(code)) return NOT_VALID;

  const settingsPrice = getPriceFromSettings(code);
  if (settingsPrice !== null) return { ok: true, code, finalPriceInr: settingsPrice };

  if (!isAdminClientConfigured()) return NOT_VALID;

  const db = createAdminClient();

  const { data: coupon, error } = await db
    .from('coupons')
    .select('*')
    .eq('code', code)
    .maybeSingle();
  if (error) throw new Error(`Coupon lookup failed: ${error.message}`);

  if (!coupon || !coupon.is_active || coupon.final_price_inr >= COURSE_PRICE_INR) {
    return NOT_VALID;
  }
  if (coupon.expires_at && new Date(coupon.expires_at) <= new Date()) {
    return { ok: false, message: 'This counsellor ID has expired.' };
  }
  if (coupon.max_uses !== null) {
    const { data: usage, error: usageError } = await db
      .from('coupon_usage')
      .select('paid_count')
      .eq('coupon_code', code)
      .maybeSingle();
    if (usageError) throw new Error(`Coupon usage lookup failed: ${usageError.message}`);
    if ((usage?.paid_count ?? 0) >= coupon.max_uses) {
      return { ok: false, message: 'This counsellor ID has been fully used.' };
    }
  }

  return { ok: true, code, finalPriceInr: coupon.final_price_inr };
}
