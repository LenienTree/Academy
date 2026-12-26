'use server';

import { revalidatePath } from 'next/cache';
import { getSignedInEmail, isListedAdmin } from '@/lib/admin/access';
import {
  COUPON_CODE_PATTERN,
  COURSE_PRICE_INR,
  PRE_REGISTER_INR,
  formatInr,
} from '@/lib/register/pricing';
import { createAdminClient } from '@/lib/supabase/admin';

export interface NewCoupon {
  code: string;
  finalPriceInr: number;
  /** YYYY-MM-DD, or empty for no expiry. */
  expiresOn: string;
  /** 0 for unlimited. */
  maxUses: number;
}

type ActionResult = { error?: string };

const NOT_ALLOWED = 'Only an admin listed in ADMIN_EMAILS can change coupons.';

export async function createCoupon(input: NewCoupon): Promise<ActionResult> {
  if (!isListedAdmin(await getSignedInEmail())) return { error: NOT_ALLOWED };

  const code = String(input.code).trim().toUpperCase();
  const finalPriceInr = Number(input.finalPriceInr);
  const maxUses = Number(input.maxUses);
  if (!COUPON_CODE_PATTERN.test(code)) {
    return { error: 'Use 3 to 32 letters, numbers or hyphens for the code.' };
  }
  if (
    !Number.isInteger(finalPriceInr) ||
    finalPriceInr < PRE_REGISTER_INR ||
    finalPriceInr >= COURSE_PRICE_INR
  ) {
    return {
      error: `Set a price from ${formatInr(PRE_REGISTER_INR)} to just under ${formatInr(COURSE_PRICE_INR)}.`,
    };
  }
  if (!Number.isInteger(maxUses) || maxUses < 0) {
    return { error: 'Enter a whole number of uses, or leave it empty.' };
  }

  // A coupon works until the end of its last day in India.
  const expiresAt = input.expiresOn ? new Date(`${input.expiresOn}T23:59:59+05:30`) : null;
  if (expiresAt && !(expiresAt > new Date())) {
    return { error: 'Choose an expiry date that has not passed.' };
  }

  const { error } = await createAdminClient()
    .from('coupons')
    .insert({
      code,
      final_price_inr: finalPriceInr,
      max_uses: maxUses || null,
      expires_at: expiresAt?.toISOString() ?? null,
    });
  if (error?.code === '23505') return { error: `${code} already exists.` };
  if (error) {
    console.error('Could not create coupon:', error);
    return { error: 'Could not save the coupon. Please try again.' };
  }

  revalidatePath('/admin/coupons');
  return {};
}

export async function setCouponActive(id: string, isActive: boolean): Promise<ActionResult> {
  if (!isListedAdmin(await getSignedInEmail())) return { error: NOT_ALLOWED };

  const { error } = await createAdminClient()
    .from('coupons')
    .update({ is_active: Boolean(isActive) })
    .eq('id', String(id));
  if (error) {
    console.error('Could not update coupon:', error);
    return { error: 'Could not update the coupon. Please try again.' };
  }

  revalidatePath('/admin/coupons');
  return {};
}
