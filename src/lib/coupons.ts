import 'server-only';
import { createAdminClient, isAdminClientConfigured } from '@/lib/supabase/admin';
import { COUPON_CODE_PATTERN, COURSE_PRICE_INR } from '@/lib/register/pricing';

export type CouponResult =
  | { ok: true; code: string; finalPriceInr: number }
  | { ok: false; message: string };

export async function checkCoupon(rawCode: string): Promise<CouponResult> {
  const code = rawCode.trim().toUpperCase();
  if (!COUPON_CODE_PATTERN.test(code)) {
    return { ok: false, message: 'This coupon code is not valid.' };
  }
  if (!isAdminClientConfigured()) {
    return { ok: false, message: 'Coupon codes are not available yet.' };
  }

  const db = createAdminClient();

  const { data: coupon, error } = await db
    .from('coupons')
    .select('*')
    .eq('code', code)
    .maybeSingle();
  if (error) throw new Error(`Coupon lookup failed: ${error.message}`);

  if (!coupon || !coupon.is_active || coupon.final_price_inr >= COURSE_PRICE_INR) {
    return { ok: false, message: 'This coupon code is not valid.' };
  }
  if (coupon.expires_at && new Date(coupon.expires_at) <= new Date()) {
    return { ok: false, message: 'This coupon code has expired.' };
  }
  if (coupon.max_uses !== null) {
    const { data: usage, error: usageError } = await db
      .from('coupon_usage')
      .select('paid_count')
      .eq('coupon_code', code)
      .maybeSingle();
    if (usageError) throw new Error(`Coupon usage lookup failed: ${usageError.message}`);
    if ((usage?.paid_count ?? 0) >= coupon.max_uses) {
      return { ok: false, message: 'This coupon code has been fully used.' };
    }
  }

  return { ok: true, code, finalPriceInr: coupon.final_price_inr };
}
