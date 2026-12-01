import StoreHome from '@/components/pages/StoreHome';
import { getStorefront } from '@/lib/storefront';
export const revalidate = 0;
export default async function Page({ params }: { params: { storeSlug: string } }) { return <StoreHome store={await getStorefront(params.storeSlug)} />; }
