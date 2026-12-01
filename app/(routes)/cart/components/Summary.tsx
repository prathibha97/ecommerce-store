'use client';
import { useStorefront } from '@/providers/StorefrontProvider';
import { storeApiUrl } from '@/lib/storefront-api';
import Button from '@/components/ui/Button';
import Currency from '@/components/ui/Currency';
import useCart from '@/hooks/use-cart';
import { toast } from '@/hooks/use-toast';
import axios from 'axios';
import { useSearchParams } from 'next/navigation';
import { FC, useEffect, useState } from 'react'

interface SummaryProps {
  
}

const Summary: FC<SummaryProps> = ({}) => {

  const searchParams = useSearchParams();
  const { items, removeAll } = useCart();
  const store = useStorefront();
  const [checkingOut, setCheckingOut] = useState(false);

  useEffect(() => {
    if (searchParams.get('success')) {
      toast({
        title: 'Payment completed',
      });
      removeAll();
    }

    if (searchParams.get('canceled')) {
      toast({
        title: 'Something went wrong!',
        description: 'Payment failed, please try again',
        variant: 'destructive'
      });
    }
  }, [searchParams, removeAll]);

  const totalPrice = items.reduce((total, item) => {
    return total + Number(item.price);
  }, 0);

  const onCheckout = async () => {
    setCheckingOut(true);
    try {
      const response = await axios.post(`${storeApiUrl(store.id)}/checkout`, {
        productIds: items.map(item => item.id),
        storeSlug: store.basePath ? store.slug : undefined,
      });
      window.location.assign(response.data.url);
    } catch {
      toast({ title: 'Could not start checkout', description: 'Please try again.', variant: 'destructive' });
      setCheckingOut(false);
    }
  };

  return (
    <div className='mt-16 rounded-lg bg-gray-50 px-4 py-6 sm:p-6 lg:col-span-5 lg:mt-0 lg:p-8'>
      <h2 className='text-lg font-medium text-gray-900'>Order summary</h2>
      <div className='mt-6 space-y-4'>
        <div className='flex items-center justify-between border-t border-gray-200 pt-4'>
          <div className='text-base font-medium text-gray-900'>Order total</div>
          <Currency value={totalPrice} />
        </div>
      </div>
      <Button
        onClick={onCheckout}
        disabled={items.length === 0 || checkingOut}
        className='w-full mt-6'
      >
        {checkingOut ? 'Opening checkout…' : 'Checkout'}
      </Button>
    </div>
  );
}

export default Summary