'use client';
import { useRouter } from 'next/navigation';
import type { PublicStore } from '@/lib/storefront';
export default function StoreSwitcher({ stores, currentId }: { stores: PublicStore[]; currentId: string }) {
  const router = useRouter();
  return <label className="mr-3 flex items-center gap-2 text-sm text-neutral-600"><span className="sr-only">Choose store</span><select aria-label="Choose store" className="min-h-[44px] max-w-[220px] rounded-md border bg-white px-3 text-black" value={currentId} onChange={event => { const store = stores.find(s => s.id === event.target.value); if (store) router.push(`/stores/${store.slug}`); }}>{stores.map(store => <option key={store.id} value={store.id}>{store.name}</option>)}</select></label>;
}
