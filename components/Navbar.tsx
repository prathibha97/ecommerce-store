import Link from 'next/link';
import MainNav from './MainNav';
import Container from './ui/Container';
import getCategories from '@/actions/get-categories';
import NavbarActions from './NavbarActions';
import { getStorefronts, type Storefront } from '@/lib/storefront';
import StoreSwitcher from './StoreSwitcher';
export default async function Navbar({ store }: { store: Storefront }) {
  const [categories, stores] = await Promise.all([getCategories(store.id), getStorefronts()]);
  return <div className="border-b"><Container><div className="flex flex-wrap items-center gap-y-3 px-4 py-4 sm:px-6 lg:px-8"><Link href={store.basePath || '/'} className="mr-4 min-w-0 max-w-full break-words text-xl font-bold">{store.name}</Link><StoreSwitcher stores={stores} currentId={store.id} /><NavbarActions /><div className="w-full pt-1"><MainNav data={categories} /></div></div></Container></div>;
}
