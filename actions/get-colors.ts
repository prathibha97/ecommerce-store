import { Color } from '@/types';
import { apiGet } from '@/lib/storefront-api';
const getColors = (storeId?: string): Promise<Color[]> => apiGet<Color[]>('colors', storeId);
export default getColors;
