import ProductPage from '@/components/pages/ProductPage';
import { getStorefront } from '@/lib/storefront';
export const revalidate = 0;
export default async function Page({ params }: { params: { storeSlug: string; productId: string } }) { return <ProductPage params={params} storeId={(await getStorefront(params.storeSlug)).id} />; }
