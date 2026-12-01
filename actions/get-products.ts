import { apiGet } from '@/lib/storefront-api';
import qs from 'query-string'
import { Product } from '@/types';



interface Query{
  categoryId?: string;
  colorId?: string;
  sizeId?: string;
  isFeatured?: boolean;
}

const getProducts = async (query:Query, storeId?: string): Promise<Product[]> => {
  const url = qs.stringifyUrl({
    url: 'products',
    query:{
      colorId: query.colorId,
      sizeId: query.sizeId,
      categoryId: query.categoryId,
      isFeatured: query.isFeatured
    }
  })
  return apiGet<Product[]>(url, storeId);
};

export default getProducts;
