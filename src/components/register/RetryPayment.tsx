'use client';

import { useEffect, useState } from 'react';
import type { CashfreeMode } from '@/lib/payments/cashfree';
import { onReturnFromCashfree, openCashfree } from '@/lib/payments/openCashfree';

/** Reopens the same Cashfree order, so a retry can never charge for a second registration. */
export function RetryPayment({ sessionId, mode }: { sessionId: string; mode: CashfreeMode }) {
  const [state, setState] = useState<'idle' | 'opening' | 'failed'>('idle');

  useEffect(() => onReturnFromCashfree(() => setState('idle')), []);

  const retry = async () => {
    setState('opening');
    try {
      await openCashfree(sessionId, mode);
    } catch {
      setState('failed');
    }
  };

  return (
    <>
      <button type="button" className="btn disabled:opacity-50" onClick={retry} disabled={state === 'opening'}>
        {state === 'opening' ? 'Opening payment…' : 'Try payment again'}
      </button>
      {state === 'failed' && (
        <span role="alert" className="text-sm text-red-700 basis-full">
          We could not open the payment page. Check your connection and try again.
        </span>
      )}
    </>
  );
}
