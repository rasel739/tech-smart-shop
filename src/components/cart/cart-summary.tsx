'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/cart-context';
import { formatPrice } from '@/data/products';
import { ShieldCheck } from 'lucide-react';

const CartSummary = () => {
  const { cartTotal, cartCount } = useCart();
  const shipping = cartTotal > 5000 ? 0 : 120;
  const total = cartTotal + shipping;

  return (
    <div className='bg-white rounded-xl border border-gray-100 shadow-sm p-5 sticky top-28'>
      <h3 className='font-semibold text-gray-800 text-lg mb-4'>Order Summary</h3>

      <div className='space-y-3 text-sm'>
        <div className='flex justify-between'>
          <span className='text-gray-500'>Subtotal ({cartCount} items)</span>
          <span className='font-medium'>{formatPrice(cartTotal)}</span>
        </div>
        <div className='flex justify-between'>
          <span className='text-gray-500'>Shipping</span>
          <span className='font-medium'>
            {shipping === 0 ? <span className='text-[#1ABA1A]'>Free</span> : formatPrice(shipping)}
          </span>
        </div>
        {shipping > 0 && (
          <p className='text-xs text-gray-400'>Free shipping on orders over ৳5,000</p>
        )}
        <div className='border-t border-gray-100 pt-3 flex justify-between'>
          <span className='font-semibold text-gray-800'>Total</span>
          <span className='text-lg font-bold text-[#1ABA1A]'>{formatPrice(total)}</span>
        </div>
      </div>

      <Link href='/checkout'>
        <Button
          className='w-full mt-5 bg-[#1ABA1A] hover:bg-green-600 text-white h-12 rounded-xl font-semibold shadow-lg'
          disabled={cartCount === 0}
        >
          Proceed to Checkout
        </Button>
      </Link>

      <div className='flex items-center justify-center gap-1.5 mt-3 text-xs text-gray-400'>
        <ShieldCheck className='w-3.5 h-3.5' />
        <span>Secure & encrypted checkout</span>
      </div>
    </div>
  );
};

export default CartSummary;
