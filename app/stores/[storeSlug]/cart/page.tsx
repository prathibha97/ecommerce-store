import Cart from '@/app/(routes)/cart/page';
import { getStorefront } from '@/lib/storefront';
export default async function Page({ params }: { params: { storeSlug: string } }) {
  await getStorefront(params.storeSlug);
  return <Cart />;
}
