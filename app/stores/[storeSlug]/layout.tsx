import StoreShell from '@/components/StoreShell';
import { findStorefront } from '@/lib/storefront';
export default async function Layout({ children, params }: { children: React.ReactNode; params: { storeSlug: string } }) {
  const store = await findStorefront(params.storeSlug);
  // Let the page's notFound() reach its boundary; no store shell for an unknown URL.
  return store ? <StoreShell store={store}>{children}</StoreShell> : <>{children}</>;
}
export async function generateMetadata({ params }: { params: { storeSlug: string } }) {
  const store = await findStorefront(params.storeSlug);
  return store ? { title: store.name, description: `Shop ${store.name}` } : { title: 'Store not found' };
}
