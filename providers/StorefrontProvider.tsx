'use client';
import { createContext, useContext, useEffect } from 'react';
import type { Storefront } from '@/lib/storefront';
import usePreviewModal from '@/hooks/use-preview-modal';

const Context = createContext<Storefront | null>(null);
export default function StorefrontProvider({ store, children }: { store: Storefront; children: React.ReactNode }) {
  useEffect(() => { usePreviewModal.getState().onClose(); }, [store.id]);
  return <Context.Provider value={store}>{children}</Context.Provider>;
}
export function useStorefront() {
  const store = useContext(Context);
  if (!store) throw new Error('Storefront context is missing');
  return store;
}
