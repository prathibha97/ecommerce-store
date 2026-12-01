import StoreHome from '@/components/pages/StoreHome';
import { getStorefront } from '@/lib/storefront';
export const revalidate = 0;
export default async function Page() { return <StoreHome store={await getStorefront()} />; }
