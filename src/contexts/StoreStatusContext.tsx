 'use client';

import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useStoreStatus as useStoreStatusService } from '@/hooks/useStoreStatus';
import type { StoreStatus } from '@/types/api';

type StoreStatusContextValue = {
  status: StoreStatus | null;
  loading: boolean;
  refresh: () => Promise<void>;
};

const StoreStatusContext = createContext<StoreStatusContextValue | undefined>(undefined);
export function StoreStatusProvider({ children }: { children: ReactNode }) {
  const { status, loading, refresh } = useStoreStatusService();

  const value = useMemo<StoreStatusContextValue>(
    () => ({ status, loading, refresh }),
    [status, loading, refresh],
  );

  return (
    <StoreStatusContext.Provider value={value}>
      {children}
    </StoreStatusContext.Provider>
  );
}

/**
 * Хук для использования статуса магазина
 * 
 * @deprecated Используйте напрямую useStoreStatus из @/hooks/useStoreStatus
 * Оставлен для обратной совместимости
 */
export function useStoreStatus() {
  const ctx = useContext(StoreStatusContext);
  if (!ctx) throw new Error('useStoreStatus must be used within StoreStatusProvider');
  return ctx;
}

