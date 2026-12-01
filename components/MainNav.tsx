'use client';
import { useStorefront } from '@/providers/StorefrontProvider';
import { cn } from '@/lib/utils';
import { Category } from '@/types';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FC } from 'react';

interface MainNavProps {
  data: Category[];
}

const MainNav: FC<MainNavProps> = ({ data }) => {
  const pathName = usePathname();
  const { basePath } = useStorefront();

  const routes = data.map((route) => ({
    href: `${basePath}/category/${route.id}`,
    label: route.name,
    active: pathName === `${basePath}/category/${route.id}`,
  }));
  return (
    <nav className='flex flex-wrap items-center gap-x-6 gap-y-3'>
      {routes.map((route) => (
        <Link
          key={route.href}
          href={route.href}
          className={cn(
            'text-sm font-medium transition-colors hover:text-black',
            route.active ? 'text-black' : 'text-neutral-500'
          )}
        >
          {route.label}
        </Link>
      ))}
    </nav>
  );
};

export default MainNav;
