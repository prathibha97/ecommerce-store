import CategoryPage from '@/components/pages/CategoryPage';
import { getStorefront } from '@/lib/storefront';
export const revalidate = 0;
export default async function Page(props: { params: { storeSlug: string; categoryId: string }; searchParams: { colorId: string; sizeId: string } }) { return <CategoryPage {...props} storeId={(await getStorefront(props.params.storeSlug)).id} />; }
