import ProductPage from '@/components/pages/ProductPage';
import { getStorefront } from '@/lib/storefront';
export const revalidate = 0;
export default async function Page({ params }: { params: { productId: string } }) { return <ProductPage params={params} storeId={(await getStorefront()).id} />; }
