'use client';

import Link from 'next/link';
import { ShoppingBag, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/cart-context';
import CartItemComponent from '@/components/cart/cart-item';
import CartSummary from '@/components/cart/cart-summary';

export default function CartPage() {
  const { items, clearCart, cartCount } = useCart();

  if (cartCount === 0) {
    return (
      <div className='min-h-screen bg-[#f0f2f5] flex items-center justify-center'>
        <div className='text-center'>
          <div className='w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4'>
            <ShoppingBag className='w-10 h-10 text-gray-400' />
          </div>
          <h1 className='text-2xl font-bold text-gray-800 mb-2'>Your cart is empty</h1>
          <p className='text-gray-500 mb-6'>Looks like you haven&apos;t added anything yet.</p>
          <Link href='/products'>
            <Button className='bg-[#1ABA1A] hover:bg-green-600 text-white rounded-xl px-8'>
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-[#f0f2f5]'>
      <div className='container mx-auto max-w-7xl px-4 py-6'>
        {/* Header */}
        <div className='flex items-center justify-between mb-6'>
          <h1 className='text-2xl md:text-3xl font-bold text-gray-900'>Shopping Cart</h1>
          <Button variant='ghost' size='sm' className='text-red-500 hover:text-red-600' onClick={clearCart}>
            Clear All
          </Button>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          {/* Cart Items */}
          <div className='lg:col-span-2 space-y-3'>
            {items.map((item) => (
              <CartItemComponent key={item.product.id} item={item} />
            ))}
            <Link href='/products' className='inline-flex items-center gap-2 text-sm text-[#1ABA1A] hover:text-green-700 mt-2'>
              <ArrowLeft className='w-4 h-4' />
              Continue Shopping
            </Link>
          </div>

          {/* Summary */}
          <CartSummary />
        </div>
      </div>
    </div>
  );
}
