import { Product } from '@/types';
import { apiGet } from '@/lib/storefront-api';
const getProduct = (id: string, storeId?: string): Promise<Product> => apiGet<Product>(`products/${encodeURIComponent(id)}`, storeId);
export default getProduct;
