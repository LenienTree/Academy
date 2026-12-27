import 'server-only';
import { getOrder, type CashfreeOrder } from '@/lib/payments/cashfree';
import { loadCourse } from '@/lib/register/loadCourse';
import { registrationFromOrder, type Registration } from '@/lib/register/registration';
import { createAdminClient, isAdminClientConfigured } from '@/lib/supabase/admin';

export interface Payment {
  registration: Registration;
  order: CashfreeOrder;
  isPaid: boolean;
}

/** Asks Cashfree for the real status. Null when this site has no such order. */
export async function getPayment(orderId: string): Promise<Payment | null> {
  const order = await getOrder(orderId);
  const registration = order && registrationFromOrder(order);
  if (!order || !registration) return null;
  return { registration, order, isPaid: order.order_status === 'PAID' };
}

/**
 * Marks the registration paid in the database, once there is one.
 * Safe to call repeatedly: the return page and the webhook both use it.
 */
export async function recordPayment({ registration, isPaid }: Payment): Promise<void> {
  if (!isPaid || !isAdminClientConfigured()) return;

  const db = createAdminClient();
  const now = new Date().toISOString();
  const paid = { payment_status: 'paid', paid_at: now, updated_at: now };

  const { data: updated, error: updateError } = await db
    .from('registrations')
    .update(paid)
    .eq('id', registration.id)
    .neq('payment_status', 'paid')
    .select('id');
  if (updateError) throw new Error(`Could not record payment: ${updateError.message}`);
  if (updated.length > 0) return;

  // Either it is already marked paid, or it could not be saved at checkout.
  const course = await loadCourse(registration.course_slug);
  const { error: insertError } = await db
    .from('registrations')
    .upsert(
      { ...registration, ...paid, course_id: course?.courseId },
      { onConflict: 'id', ignoreDuplicates: true }
    );
  if (insertError) throw new Error(`Could not save paid registration: ${insertError.message}`);
}
