'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/cart-context';
import { formatPrice } from '@/data/products';
import type { ShippingAddress, PaymentMethod } from '@/types';
import { CheckCircle } from 'lucide-react';

interface OrderReviewProps {
  shipping: ShippingAddress;
  payment: PaymentMethod;
  onBack: () => void;
  onPlace: () => void;
}

const paymentLabels: Record<PaymentMethod, string> = {
  cod: 'Cash on Delivery',
  bkash: 'bKash',
  sslcommerz: 'Card / Bank',
};

const OrderReview = ({ shipping, payment, onBack, onPlace }: OrderReviewProps) => {
  const { items, cartTotal } = useCart();
  const shippingCost = cartTotal > 5000 ? 0 : 120;
  const total = cartTotal + shippingCost;

  return (
    <div className='bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-6'>
      <h2 className='text-lg font-semibold text-gray-800'>Review Your Order</h2>

      {/* Shipping */}
      <div className='p-4 bg-gray-50 rounded-lg'>
        <h3 className='text-sm font-semibold text-gray-700 mb-2'>Shipping Address</h3>
        <p className='text-sm text-gray-600'>
          {shipping.fullName}<br />
          {shipping.address}<br />
          {shipping.city}, {shipping.district} - {shipping.postalCode}<br />
          Phone: {shipping.phone}
        </p>
      </div>

      {/* Payment */}
      <div className='p-4 bg-gray-50 rounded-lg'>
        <h3 className='text-sm font-semibold text-gray-700 mb-1'>Payment Method</h3>
        <p className='text-sm text-gray-600'>{paymentLabels[payment]}</p>
      </div>

      {/* Items */}
      <div>
        <h3 className='text-sm font-semibold text-gray-700 mb-3'>Order Items</h3>
        <div className='space-y-2'>
          {items.map((item) => (
            <div key={item.product.id} className='flex items-center gap-3'>
              <div className='relative w-12 h-12 rounded-lg overflow-hidden bg-gray-50'>
                <Image src={item.product.images[0]} alt={item.product.name} fill sizes='48px' className='object-cover' />
              </div>
              <div className='flex-1 min-w-0'>
                <p className='text-sm text-gray-800 truncate'>{item.product.name}</p>
                <p className='text-xs text-gray-400'>Qty: {item.quantity}</p>
              </div>
              <span className='text-sm font-medium'>{formatPrice(item.product.price * item.quantity)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Total */}
      <div className='border-t border-gray-100 pt-4 space-y-2 text-sm'>
        <div className='flex justify-between'><span className='text-gray-500'>Subtotal</span><span>{formatPrice(cartTotal)}</span></div>
        <div className='flex justify-between'><span className='text-gray-500'>Shipping</span><span>{shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}</span></div>
        <div className='flex justify-between text-base font-bold pt-2 border-t'><span>Total</span><span className='text-[#1ABA1A]'>{formatPrice(total)}</span></div>
      </div>

      <div className='flex gap-3'>
        <Button variant='outline' onClick={onBack} className='h-11 px-6 rounded-xl'>Back</Button>
        <Button className='flex-1 bg-[#1ABA1A] hover:bg-green-600 text-white h-11 rounded-xl font-semibold shadow-lg' onClick={onPlace}>
          <CheckCircle className='w-4 h-4 mr-2' />
          Place Order
        </Button>
      </div>
    </div>
  );
};

export default OrderReview;
