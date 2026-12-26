import { NextResponse } from 'next/server';
import { checkCoupon } from '@/lib/coupons';

/** Previews the coupon price. Checkout checks the code again before charging. */
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const code = typeof body?.code === 'string' ? body.code : '';
    return NextResponse.json(await checkCoupon(code));
  } catch (err) {
    console.error('Coupon check failed:', err);
    return NextResponse.json(
      { ok: false, message: 'We could not check this code. Please try again.' },
      { status: 500 }
    );
  }
}
