'use client';

import Image from 'next/image';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { CartItem as CartItemType } from '@/types';
import { formatPrice } from '@/data/products';
import { useCart } from '@/context/cart-context';

interface CartItemProps {
  item: CartItemType;
}

const CartItem = ({ item }: CartItemProps) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className='flex gap-4 bg-white rounded-xl p-4 border border-gray-100 shadow-sm'>
      {/* Image */}
      <div className='relative w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0'>
        <Image src={item.product.images[0]} alt={item.product.name} fill sizes='96px' className='object-cover' />
      </div>

      {/* Info */}
      <div className='flex-1 min-w-0'>
        <h3 className='text-sm font-semibold text-gray-800 line-clamp-1'>{item.product.name}</h3>
        <p className='text-xs text-gray-400 mt-0.5'>{item.product.brand}</p>
        <p className='text-sm font-bold text-[#1ABA1A] mt-1'>{formatPrice(item.product.price)}</p>

        <div className='flex items-center justify-between mt-2'>
          {/* Quantity Controls */}
          <div className='flex items-center border border-gray-200 rounded-lg overflow-hidden'>
            <Button
              size='icon'
              variant='ghost'
              className='w-8 h-8 rounded-none'
              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
              aria-label='Decrease quantity'
            >
              <Minus className='w-3.5 h-3.5' />
            </Button>
            <span className='w-10 text-center text-sm font-medium'>{item.quantity}</span>
            <Button
              size='icon'
              variant='ghost'
              className='w-8 h-8 rounded-none'
              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
              aria-label='Increase quantity'
            >
              <Plus className='w-3.5 h-3.5' />
            </Button>
          </div>

          {/* Subtotal + Remove */}
          <div className='flex items-center gap-3'>
            <span className='text-sm font-bold text-gray-800'>
              {formatPrice(item.product.price * item.quantity)}
            </span>
            <Button
              size='icon'
              variant='ghost'
              className='w-8 h-8 text-red-400 hover:text-red-500 hover:bg-red-50'
              onClick={() => removeFromCart(item.product.id)}
              aria-label='Remove item'
            >
              <Trash2 className='w-4 h-4' />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
