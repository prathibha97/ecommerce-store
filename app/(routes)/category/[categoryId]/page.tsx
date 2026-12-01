import CategoryPage from '@/components/pages/CategoryPage';
import { getStorefront } from '@/lib/storefront';
export const revalidate = 0;
export default async function Page(props: { params: { categoryId: string }; searchParams: { colorId: string; sizeId: string } }) { return <CategoryPage {...props} storeId={(await getStorefront()).id} />; }
