import StoreShell from '@/components/StoreShell';
import { getStorefront } from '@/lib/storefront';
export default async function Layout({ children }: { children: React.ReactNode }) {
  return <StoreShell store={await getStorefront()}>{children}</StoreShell>;
}
