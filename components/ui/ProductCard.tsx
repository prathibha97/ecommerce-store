'use client';
import { useStorefront } from '@/providers/StorefrontProvider';
import { Product } from '@/types';
import { Expand, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { FC, MouseEventHandler } from 'react';
import Currency from './Currency';
import IconButton from './IconButton';
import usePreviewModal from '@/hooks/use-preview-modal';
import useCart from '@/hooks/use-cart';

interface ProductCardProps {
  data: Product;
}

const ProductCard: FC<ProductCardProps> = ({ data }) => {
  const previewModal = usePreviewModal()
  const cart = useCart()
  const { basePath } = useStorefront()

  const onPreview: MouseEventHandler<HTMLButtonElement> = (event) => {
    event.stopPropagation();
    previewModal.onOpen(data)
  };

  const onAddToCart: MouseEventHandler<HTMLButtonElement> = (event) => {
    event.stopPropagation();
    cart.addItem(data);
  };

  return (
    <article
      className='bg-white group cursor-pointer rounded-xl border p-3 space-y-4'
    >
      {/* IMages and actions */}
      <div className='aspect-square rounded-xl bg-gray-100 relative'>
        <Link href={`${basePath}/product/${data.id}`} aria-label={`View ${data.name}`} className="absolute inset-0 z-10 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-black" />
        <Image
          alt={data.name}
          src={data?.images?.[0]?.url}
          fill
          className='aspect-square object-cover rounded-md'
        />
        <div className='opacity-0 group-hover:opacity-100 transition absolute z-20 w-full px-6 bottom-5'>
          <div className='flex gap-x-6 justify-center'>
            <IconButton
              aria-label={`Preview ${data.name}`}
              onClick={onPreview}
              icon={<Expand className='text-gray-600' size={20} />}
            />
            <IconButton
              aria-label={`Add ${data.name} to cart`}
              onClick={onAddToCart}
              icon={<ShoppingCart className='text-gray-600' size={20} />}
            />
          </div>
        </div>
      </div>
      {/* Description */}
      <div>
        <Link href={`${basePath}/product/${data.id}`} className='font-semibold text-lg'>{data.name}</Link>
        {/* @ts-ignore */}
        <p className='text-sm text-gray-500'>{data.category?.name}</p>
      </div>
      {/* price */}
      <div className='flex items-center justify-between'>
        <Currency value={data?.price} />
      </div>
    </article>
  );
};

export default ProductCard;
