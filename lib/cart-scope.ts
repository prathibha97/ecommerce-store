export function itemsForStore<T extends { storeId: string }>(items: T[], storeId: string): T[] {
  return items.filter(item => item.storeId === storeId);
}
export function removeStoreItems<T extends { storeId: string }>(items: T[], storeId: string): T[] {
  return items.filter(item => item.storeId !== storeId);
}
