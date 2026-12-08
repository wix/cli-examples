import { useEffect, useState } from 'react';
import { dashboard } from '@wix/dashboard';

/** Reads and validates the `params` passed through `dashboard.openModal`. Returns null until they arrive. */
export function useModalParams<T>(parse: (value: unknown) => T | null): T | null {
  const [params, setParams] = useState<T | null>(null);

  useEffect(() => {
    const { disconnect } = dashboard.observeState<unknown>((incoming) => {
      const parsed = parse(incoming);
      if (parsed) setParams(parsed);
    });
    return disconnect;
    // `parse` is a stable module-level function.
  }, []);

  return params;
}
