import { CouponsManager, type CouponRow } from '@/components/admin/CouponsManager';
import { getSignedInEmail, isListedAdmin } from '@/lib/admin/access';
import { getPricing } from '@/lib/pricingStore';
import { createAdminClient, isAdminClientConfigured } from '@/lib/supabase/admin';

function Notice({ children }: { children: React.ReactNode }) {
  return (
    <div className="p-5 border border-[#FE6500] bg-[#FE6500]/10 text-sm leading-relaxed">{children}</div>
  );
}

export default async function AdminCouponsPage() {
  if (!isListedAdmin(await getSignedInEmail())) {
    return (
      <Notice>
        Counsellor IDs change what students pay, so only listed admins can manage them. Add your
        login email to <code>ADMIN_EMAILS</code> in the server settings, then reload this page.
      </Notice>
    );
  }
  if (!isAdminClientConfigured()) {
    return (
      <Notice>
        Add the Supabase <code>service_role</code> key as <code>SUPABASE_SERVICE_ROLE_KEY</code> in
        the server settings, then reload this page. The public anon key does not work here.
      </Notice>
    );
  }

  const db = createAdminClient();
  const [coupons, usage] = await Promise.all([
    db.from('coupons').select('*').order('created_at', { ascending: false }),
    db.from('coupon_usage').select('*'),
  ]);
  const error = coupons.error ?? usage.error;
  if (error) {
    console.error('Could not load coupons:', error);
    return (
      <Notice>
        Counsellor IDs could not be loaded. If this is a new setup, run{' '}
        <code>supabase/migrations/20261227_coupons_and_cashfree.sql</code> in the Supabase SQL
        Editor first.
      </Notice>
    );
  }

  const paidCounts = new Map(usage.data?.map((u) => [u.coupon_code, u.paid_count]));
  const now = new Date();
  const rows: CouponRow[] = (coupons.data ?? []).map((c) => ({
    id: c.id,
    code: c.code,
    finalPriceInr: c.final_price_inr,
    maxUses: c.max_uses,
    paidCount: paidCounts.get(c.code) ?? 0,
    expiresOn: c.expires_at
      ? new Date(c.expires_at).toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          timeZone: 'Asia/Kolkata',
        })
      : null,
    isExpired: Boolean(c.expires_at) && new Date(c.expires_at!) <= now,
    isActive: c.is_active,
  }));

  return <CouponsManager coupons={rows} pricing={await getPricing()} />;
}
