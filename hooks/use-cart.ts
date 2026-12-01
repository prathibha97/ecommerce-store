'use client';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { useCallback } from 'react';
import { Product } from '@/types';
import { toast } from './use-toast';
import { useStorefront } from '@/providers/StorefrontProvider';
import { itemsForStore, removeStoreItems } from '@/lib/cart-scope';

interface CartStore {
  items: Product[];
  addItem: (data: Product) => void;
  removeItem: (id: string, storeId: string) => void;
  removeAll: (storeId: string) => void;
}
const useCartStorage = create(persist<CartStore>((set, get) => ({
  items: [],
  addItem: data => {
    if (get().items.some(item => item.id === data.id && item.storeId === data.storeId)) {
      toast({ title: 'Item already in cart' }); return;
    }
    set({ items: [...get().items, data] });
    toast({ title: 'Item added to cart' });
  },
  removeItem: (id, storeId) => {
    set({ items: get().items.filter(item => item.id !== id || item.storeId !== storeId) });
    toast({ title: 'Item removed from cart' });
  },
  removeAll: storeId => set({ items: removeStoreItems(get().items, storeId) }),
}), {
  name: 'cart-storage', storage: createJSONStorage(() => localStorage),
}));

export default function useCart() {
  const { id } = useStorefront();
  const state = useCartStorage();
  const addItem = useCallback((product: Product) => {
    if (product.storeId !== id) { toast({ title: 'This product belongs to another store' }); return; }
    state.addItem(product);
  }, [id, state.addItem]);
  const removeItem = useCallback((productId: string) => state.removeItem(productId, id), [id, state.removeItem]);
  const removeAll = useCallback(() => state.removeAll(id), [id, state.removeAll]);
  return { items: itemsForStore(state.items, id), addItem, removeItem, removeAll };
}
