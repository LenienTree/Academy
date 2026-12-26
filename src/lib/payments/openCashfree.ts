import type { CashfreeMode } from '@/lib/payments/cashfree';

type CashfreeFactory = (options: { mode: CashfreeMode }) => {
  checkout: (options: { paymentSessionId: string; redirectTarget: '_self' }) => Promise<{ error?: { message?: string } } | undefined>;
};

declare global {
  interface Window {
    Cashfree?: CashfreeFactory;
  }
}

function loadCashfree(): Promise<CashfreeFactory> {
  if (window.Cashfree) return Promise.resolve(window.Cashfree);
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://sdk.cashfree.com/js/v3/cashfree.js';
    script.onload = () =>
      window.Cashfree ? resolve(window.Cashfree) : reject(new Error('Cashfree did not load.'));
    script.onerror = () => {
      script.remove();
      reject(new Error('Cashfree did not load.'));
    };
    document.head.append(script);
  });
}

/** Leaves the site for Cashfree's payment page in the same tab. */
export async function openCashfree(paymentSessionId: string, mode: CashfreeMode): Promise<void> {
  const cashfree = await loadCashfree();
  const result = await cashfree({ mode }).checkout({ paymentSessionId, redirectTarget: '_self' });
  if (result?.error) throw new Error(result.error.message ?? 'Cashfree could not open.');
}

/** Pressing Back from Cashfree can restore the page exactly as it was left, mid-payment. */
export function onReturnFromCashfree(reset: () => void): () => void {
  const handler = (event: PageTransitionEvent) => {
    if (event.persisted) reset();
  };
  window.addEventListener('pageshow', handler);
  return () => window.removeEventListener('pageshow', handler);
}
