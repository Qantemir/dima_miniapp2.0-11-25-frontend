 'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

type AdminViewContextValue = {
  forceClientView: boolean;
  setForceClientView: (value: boolean) => void;
};

export const AdminViewContext = createContext<AdminViewContextValue | undefined>(undefined);

export const AdminViewProvider = ({ children }: { children: ReactNode }) => {
  const [forceClientView, setForceClientView] = useState<boolean>(false);

  // setForceClientView — стабильная ссылка от useState, дополнительная обёртка useCallback не нужна.
  const value = useMemo<AdminViewContextValue>(
    () => ({
      forceClientView,
      setForceClientView,
    }),
    [forceClientView],
  );

  return <AdminViewContext.Provider value={value}>{children}</AdminViewContext.Provider>;
};

export const useAdminView = () => {
  const context = useContext(AdminViewContext);
  if (!context) {
    throw new Error('useAdminView must be used within AdminViewProvider');
  }
  return context;
};

