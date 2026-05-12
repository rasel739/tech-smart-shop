'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/context/cart-context';
import CheckoutSteps from '@/components/checkouts/checkout-steps';
import ShippingForm from '@/components/checkouts/shipping-form';
import PaymentMethodComponent from '@/components/checkouts/payment-method';
import OrderReview from '@/components/checkouts/order-review';
import { Button } from '@/components/ui/button';
import { CheckCircle, ShoppingBag } from 'lucide-react';
import type { ShippingAddress, PaymentMethod } from '@/types';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, cartCount, clearCart } = useCart();
  const [step, setStep] = useState(0);
  const [placed, setPlaced] = useState(false);

  const [shipping, setShipping] = useState<ShippingAddress>({
    fullName: '', phone: '', address: '', city: '', district: '', postalCode: '',
  });
  const [payment, setPayment] = useState<PaymentMethod>('cod');

  if (cartCount === 0 && !placed) {
    return (
      <div className='min-h-screen bg-[#f0f2f5] flex items-center justify-center'>
        <div className='text-center'>
          <div className='w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4'>
            <ShoppingBag className='w-10 h-10 text-gray-400' />
          </div>
          <h1 className='text-xl font-bold text-gray-800 mb-2'>Your cart is empty</h1>
          <p className='text-gray-500 mb-6'>Add some products before checking out.</p>
          <Link href='/products'>
            <Button className='bg-[#1ABA1A] hover:bg-green-600 text-white rounded-xl px-8'>Shop Now</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (placed) {
    return (
      <div className='min-h-screen bg-[#f0f2f5] flex items-center justify-center'>
        <div className='text-center max-w-md'>
          <div className='w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4'>
            <CheckCircle className='w-10 h-10 text-[#1ABA1A]' />
          </div>
          <h1 className='text-2xl font-bold text-gray-800 mb-2'>Order Placed Successfully!</h1>
          <p className='text-gray-500 mb-6'>Thank you for your purchase. Your order ID is #{Date.now().toString(36).toUpperCase()}.</p>
          <Link href='/'>
            <Button className='bg-[#1ABA1A] hover:bg-green-600 text-white rounded-xl px-8'>Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = () => {
    clearCart();
    setPlaced(true);
  };

  return (
    <div className='min-h-screen bg-[#f0f2f5]'>
      <div className='container mx-auto max-w-3xl px-4 py-8'>
        <h1 className='text-2xl font-bold text-gray-900 text-center mb-6'>Checkout</h1>
        <CheckoutSteps current={step} />

        {step === 0 && <ShippingForm data={shipping} onChange={setShipping} onNext={() => setStep(1)} />}
        {step === 1 && <PaymentMethodComponent selected={payment} onSelect={setPayment} onNext={() => setStep(2)} onBack={() => setStep(0)} />}
        {step === 2 && <OrderReview shipping={shipping} payment={payment} onBack={() => setStep(1)} onPlace={handlePlaceOrder} />}
      </div>
    </div>
  );
}
