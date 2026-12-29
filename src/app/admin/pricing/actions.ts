'use server';

import { getSignedInEmail, isListedAdmin } from '@/lib/admin/access';
import { savePricing } from '@/lib/pricingStore';
import { isValidPricing, type Pricing } from '@/lib/register/pricing';

export async function updatePricing(input: Pricing): Promise<{ error?: string }> {
  if (!isListedAdmin(await getSignedInEmail())) {
    return { error: 'Only an admin listed in ADMIN_EMAILS can change prices.' };
  }
  const pricing = {
    courseInr: Number(input?.courseInr),
    preRegisterInr: Number(input?.preRegisterInr),
  };
  if (!isValidPricing(pricing)) {
    return { error: 'Use whole rupees. The pre-registration amount must be below the course fee.' };
  }
  try {
    await savePricing(pricing);
    return {};
  } catch (err) {
    console.error('Could not save prices:', err);
    return { error: 'Could not save the prices. Please try again.' };
  }
}
