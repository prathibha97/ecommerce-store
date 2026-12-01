import getProducts from '@/actions/get-products';
import Billboard from '@/components/Billboard';
import ProductList from '@/components/ProductList';
import Container from '@/components/ui/Container';
import type { Storefront } from '@/lib/storefront';
export default async function StoreHome({ store }: { store: Storefront }) {
  const products = await getProducts({ isFeatured: true }, store.id);
  return <Container><div className="space-y-10 pb-10">{store.billboard && <Billboard data={store.billboard} />}<div className="px-4 sm:px-6 lg:px-8"><ProductList title="Featured Products" items={products} /></div></div></Container>;
}
