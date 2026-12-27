import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';

const API_VERSION = '2026-01-01';
const ORDER_LIFETIME_MS = 24 * 60 * 60 * 1000;

export type CashfreeMode = 'sandbox' | 'production';

export interface CashfreeOrder {
  order_id: string;
  order_amount: number;
  order_currency: string;
  order_status: 'ACTIVE' | 'PAID' | 'EXPIRED' | 'TERMINATED' | 'TERMINATION_REQUESTED';
  payment_session_id: string;
  customer_details: { customer_email: string; customer_phone: string };
  order_tags: Record<string, string> | null;
}

class CashfreeError extends Error {
  constructor(
    readonly status: number,
    message: string
  ) {
    super(`Cashfree ${status}: ${message}`);
  }
}

export function getCashfreeMode(): CashfreeMode {
  return process.env.CASHFREE_ENV === 'production' ? 'production' : 'sandbox';
}

export function isCashfreeConfigured(): boolean {
  return Boolean(process.env.CASHFREE_APP_ID && process.env.CASHFREE_SECRET_KEY);
}

async function callCashfree(path: string, init: RequestInit = {}): Promise<CashfreeOrder> {
  const host = getCashfreeMode() === 'production' ? 'api' : 'sandbox';
  const response = await fetch(`https://${host}.cashfree.com/pg${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      'x-api-version': API_VERSION,
      'x-client-id': process.env.CASHFREE_APP_ID!,
      'x-client-secret': process.env.CASHFREE_SECRET_KEY!,
      ...init.headers,
    },
    cache: 'no-store',
    signal: AbortSignal.timeout(15_000),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body) {
    throw new CashfreeError(response.status, body?.message ?? 'no message');
  }
  return body;
}

export function createOrder(order: {
  orderId: string;
  amountInr: number;
  customer: { id: string; name: string; email: string; phone: string };
  note: string;
  tags: Record<string, string>;
  origin: string;
}): Promise<CashfreeOrder> {
  const { orderId, amountInr, customer, note, tags, origin } = order;
  return callCashfree('/orders', {
    method: 'POST',
    body: JSON.stringify({
      order_id: orderId,
      order_amount: amountInr,
      order_currency: 'INR',
      order_expiry_time: new Date(Date.now() + ORDER_LIFETIME_MS).toISOString(),
      customer_details: {
        customer_id: customer.id,
        // Cashfree rejects names under 3 characters; the name is optional there.
        ...(customer.name.length >= 3 && { customer_name: customer.name }),
        customer_email: customer.email,
        customer_phone: customer.phone,
      },
      // Cashfree only accepts these characters in a note, and at most 250 of them.
      order_note: note.replace(/[^A-Za-z0-9 ,.:!?_*-]+/g, ' ').replace(/ {2,}/g, ' ').slice(0, 250),
      order_tags: tags,
      order_meta: {
        return_url: `${origin}/register/status?order_id=${orderId}`,
        // Cashfree only accepts https here, so local runs rely on the return page.
        ...(origin.startsWith('https://') && {
          notify_url: `${origin}/api/payments/cashfree/webhook`,
        }),
      },
    }),
  });
}

/** Null when Cashfree has no order with this ID. */
export async function getOrder(orderId: string): Promise<CashfreeOrder | null> {
  try {
    return await callCashfree(`/orders/${encodeURIComponent(orderId)}`);
  } catch (err) {
    if (err instanceof CashfreeError && err.status === 404) return null;
    throw err;
  }
}

/** The signature covers the exact bytes Cashfree sent, so pass the unparsed body. */
export function isValidWebhook(rawBody: string, timestamp: string, signature: string): boolean {
  const expected = createHmac('sha256', process.env.CASHFREE_SECRET_KEY!)
    .update(timestamp + rawBody)
    .digest();
  const received = Buffer.from(signature, 'base64');
  return received.length === expected.length && timingSafeEqual(received, expected);
}
