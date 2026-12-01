import { Billboard } from '@/types';
import { apiGet } from '@/lib/storefront-api';
const getBillboard = (id: string, storeId?: string): Promise<Billboard> => apiGet<Billboard>(`billboards/${encodeURIComponent(id)}`, storeId);
export default getBillboard;
