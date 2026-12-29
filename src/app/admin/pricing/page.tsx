import { PricingForm } from '@/components/admin/PricingForm';
import { getSignedInEmail, isListedAdmin } from '@/lib/admin/access';
import { getPricing } from '@/lib/pricingStore';

export default async function AdminPricingPage() {
  if (!isListedAdmin(await getSignedInEmail())) {
    return (
      <p>
        Only listed admins can change prices. Add your login email to <code>ADMIN_EMAILS</code> in
        the server settings, then reload this page.
      </p>
    );
  }
  return <PricingForm pricing={await getPricing()} />;
}
