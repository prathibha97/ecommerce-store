import getCategory from '@/actions/get-Category';
import getColors from '@/actions/get-colors';
import getProducts from '@/actions/get-products';
import getSizes from '@/actions/get-sizes';
import Billboard from '@/components/Billboard';
import Container from '@/components/ui/Container';
import NoResults from '@/components/ui/NoResults';
import ProductCard from '@/components/ui/ProductCard';
import { FC } from 'react';
import Filter from '@/app/(routes)/category/[categoryId]/components/Filter';
import MobileFilters from '@/app/(routes)/category/[categoryId]/components/MobileFilters';

export const revalidate = 0

export interface CategoryProps {
  storeId: string;
  params:{
    categoryId: string
  },
  searchParams:{
    colorId: string
    sizeId: string
  }
}

const Category: FC<CategoryProps> = async({params,searchParams,storeId}) => {
  const [products, sizes, colors, category] = await Promise.all([
    getProducts({ categoryId: params.categoryId, colorId: searchParams.colorId, sizeId: searchParams.sizeId }, storeId),
    getSizes(storeId), getColors(storeId), getCategory(params.categoryId, storeId),
  ]);

  return <div className="bg-white">
      <Container>
        <Billboard 
          data={category.billboard}
        />
        <div className="px-4 sm:px-6 lg:px-8 pb-24">
          <div className="lg:grid lg:grid-cols-5 lg:gap-x-8">
            <MobileFilters sizes={sizes} colors={colors} />
            <div className="hidden lg:block">
              <Filter
                valueKey="sizeId" 
                name="Sizes" 
                data={sizes}
              />
              <Filter 
                valueKey="colorId" 
                name="Colors" 
                data={colors}
              />
            </div>
            <div className="mt-6 lg:col-span-4 lg:mt-0">
              {products.length === 0 && <NoResults />}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {products.map((item) => (
                  <ProductCard key={item.id} data={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>;
};

export default Category;
