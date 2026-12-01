import StoreShell from '@/components/StoreShell';
import { getStorefront } from '@/lib/storefront';
export default async function Layout({ children, params }: { children: React.ReactNode; params: { storeSlug: string } }) {
  return <StoreShell store={await getStorefront(params.storeSlug)}>{children}</StoreShell>;
}
export async function generateMetadata({ params }: { params: { storeSlug: string } }) {
  const store = await getStorefront(params.storeSlug);
  return { title: store.name, description: `Shop ${store.name}` };
}
