import { Category } from '@/types';
import { apiGet } from '@/lib/storefront-api';
const getCategory = (id: string, storeId?: string): Promise<Category> => apiGet<Category>(`categories/${encodeURIComponent(id)}`, storeId);
export default getCategory;
