'use client';

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/cart-context';
import { formatPrice } from '@/data/products';

const Cart = () => {
  const { cartCount, cartTotal } = useCart();

  return (
    <Link
      href='/cart'
      className='inline-flex items-center gap-2 px-3 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors'
    >
      <div className='relative'>
        <ShoppingCart className='w-5 h-5 text-gray-700' />
        {cartCount > 0 && (
          <span className='absolute -top-2 -right-2 bg-green-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold'>
            {cartCount}
          </span>
        )}
      </div>
      <div className='flex flex-col items-start text-left'>
        <span className='text-xs font-medium text-gray-600'>Cart</span>
        <span className='text-xs font-bold text-gray-800'>{formatPrice(cartTotal)}</span>
      </div>
    </Link>
  );
};

export default Cart;
