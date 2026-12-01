export function adminApiRoot() {
  const configured = process.env.NEXT_PUBLIC_ADMIN_API_URL || process.env.NEXT_PUBLIC_API_URL;
  if (!configured) throw new Error('Storefront API is not configured');
  const url = new URL(configured);
  url.pathname = '/api'; url.search = ''; url.hash = '';
  return url.toString().replace(/\/$/, '');
}

export function storeApiUrl(storeId?: string) {
  return storeId ? `${adminApiRoot()}/${encodeURIComponent(storeId)}` : process.env.NEXT_PUBLIC_API_URL!;
}

export async function apiGet<T>(path: string, storeId?: string): Promise<T> {
  const response = await fetch(`${storeApiUrl(storeId)}/${path}`, { cache: 'no-store' });
  if (response.status === 404) {
    const { notFound } = await import('next/navigation');
    notFound();
  }
  if (!response.ok) throw new Error(`Store request failed (${response.status})`);
  return response.json();
}
