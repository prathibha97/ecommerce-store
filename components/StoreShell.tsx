import type { Storefront } from '@/lib/storefront';
import StorefrontProvider from '@/providers/StorefrontProvider';
import ModalProvider from '@/providers/ModalProvider';
import Navbar from './Navbar';
import Footer from './Footer';
export default function StoreShell({ store, children }: { store: Storefront; children: React.ReactNode }) {
  return <StorefrontProvider store={store}><ModalProvider /><Navbar store={store} />{children}<Footer name={store.name} /></StorefrontProvider>;
}
