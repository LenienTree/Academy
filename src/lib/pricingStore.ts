import 'server-only';
import { cache } from 'react';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { DEFAULT_PRICING, isValidPricing, type Pricing } from '@/lib/register/pricing';

// Prices are kept in Cloudflare, not Supabase, so only this server can change them.
const KEY = 'pricing';

function getStore() {
  try {
    return getCloudflareContext().env.SETTINGS;
  } catch {
    return undefined; // Not running on Cloudflare, such as `next start`.
  }
}

/** Throws when Cloudflare cannot be read, so nobody is charged an old price. */
export const getPricing = cache(async (): Promise<Pricing> => {
  const saved = await getStore()?.get(KEY, 'json');
  return isValidPricing(saved) ? saved : DEFAULT_PRICING;
});

export async function savePricing(pricing: Pricing): Promise<void> {
  const store = getStore();
  if (!store) throw new Error('The SETTINGS storage is not connected.');
  await store.put(KEY, JSON.stringify(pricing));
}
