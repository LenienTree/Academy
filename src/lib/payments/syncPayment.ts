import 'server-only';
import { createAdminClient } from '@/lib/supabase/admin';
import { getOrder, type CashfreeOrder } from '@/lib/payments/cashfree';
import type { RegistrationRecord } from '@/types/database';

export interface PaymentState {
  registration: RegistrationRecord;
  isPaid: boolean;
  /** Missing once the registration is already marked paid. */
  order?: CashfreeOrder;
}

/**
 * Asks Cashfree for the real order status and records a successful payment.
 * Safe to call repeatedly: the return page and the webhook both use it.
 */
export async function syncPayment(orderId: string): Promise<PaymentState | null> {
  const db = createAdminClient();
  const { data: registration, error } = await db
    .from('registrations')
    .select('*')
    .eq('cashfree_order_id', orderId)
    .maybeSingle();
  if (error) throw new Error(`Registration lookup failed: ${error.message}`);
  if (!registration) return null;
  if (registration.payment_status === 'paid') return { registration, isPaid: true };

  const order = await getOrder(orderId);
  if (order.order_status !== 'PAID') return { registration, isPaid: false, order };

  if (Number(order.order_amount) !== registration.amount_inr || order.order_currency !== 'INR') {
    throw new Error(`Order ${orderId} was paid with an unexpected amount or currency.`);
  }

  const { error: updateError } = await db
    .from('registrations')
    .update({
      payment_status: 'paid',
      paid_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq('id', registration.id)
    .neq('payment_status', 'paid');
  if (updateError) throw new Error(`Could not record payment: ${updateError.message}`);

  return { registration, isPaid: true, order };
}
