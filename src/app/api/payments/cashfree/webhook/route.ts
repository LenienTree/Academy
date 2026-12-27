import { NextResponse } from 'next/server';
import { isCashfreeConfigured, isValidWebhook } from '@/lib/payments/cashfree';
import { getPayment, recordPayment } from '@/lib/payments/payment';

/** Records payments even when the student closes the tab before returning to the site. */
export async function POST(request: Request) {
  const rawBody = await request.text();
  const timestamp = request.headers.get('x-webhook-timestamp') ?? '';
  const signature = request.headers.get('x-webhook-signature') ?? '';
  if (!isCashfreeConfigured() || !isValidWebhook(rawBody, timestamp, signature)) {
    return NextResponse.json({ message: 'Invalid signature' }, { status: 401 });
  }

  try {
    const orderId = JSON.parse(rawBody)?.data?.order?.order_id;
    const payment = typeof orderId === 'string' ? await getPayment(orderId) : null;
    if (payment) await recordPayment(payment);
    return NextResponse.json({ received: true });
  } catch (err) {
    // Any status other than 200 makes Cashfree send the webhook again later.
    console.error('Cashfree webhook failed:', err);
    return NextResponse.json({ message: 'Could not process webhook' }, { status: 500 });
  }
}
