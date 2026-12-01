import { Size } from '@/types';
import { apiGet } from '@/lib/storefront-api';
const getSizes = (storeId?: string): Promise<Size[]> => apiGet<Size[]>('sizes', storeId);
export default getSizes;
