import { Category } from '@/types';
import { apiGet } from '@/lib/storefront-api';
const getCategories = (storeId?: string): Promise<Category[]> => apiGet<Category[]>('categories', storeId);
export default getCategories;
