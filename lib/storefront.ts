import { cache } from 'react';
import { notFound } from 'next/navigation';
import { adminApiRoot } from './storefront-api';
import type { Billboard } from '@/types';

export interface PublicStore { id: string; name: string; slug: string; }
export interface Storefront extends PublicStore { billboard: Billboard | null; basePath: string; }

export const findStorefront = cache(async (slug?: string): Promise<Storefront | null> => {
  const key = slug || new URL(process.env.NEXT_PUBLIC_API_URL!).pathname.split('/').filter(Boolean).pop();
  if (!key) throw new Error('Default store is not configured');
  const response = await fetch(`${adminApiRoot()}/storefronts/${encodeURIComponent(key)}`, { cache: 'no-store' });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('Could not load this store');
  const store = await response.json();
  return { ...store, basePath: slug ? `/stores/${store.slug}` : '' };
});

export const getStorefronts = cache(async (): Promise<PublicStore[]> => {
  const response = await fetch(`${adminApiRoot()}/storefronts`, { cache: 'no-store' });
  if (!response.ok) throw new Error('Could not load stores');
  return response.json();
});

export async function getStorefront(slug?: string): Promise<Storefront> {
  const store = await findStorefront(slug);
  if (!store) notFound();
  return store;
}
