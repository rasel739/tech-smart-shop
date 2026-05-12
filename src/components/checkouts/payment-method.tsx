'use client';

import { Button } from '@/components/ui/button';
import { Banknote, CreditCard, Smartphone } from 'lucide-react';
import type { PaymentMethod as PaymentMethodType } from '@/types';

interface PaymentMethodProps {
  selected: PaymentMethodType;
  onSelect: (method: PaymentMethodType) => void;
  onNext: () => void;
  onBack: () => void;
}

const methods: { value: PaymentMethodType; label: string; description: string; icon: typeof Banknote }[] = [
  { value: 'cod', label: 'Cash on Delivery', description: 'Pay when you receive your order', icon: Banknote },
  { value: 'bkash', label: 'bKash', description: 'Pay via bKash mobile wallet', icon: Smartphone },
  { value: 'sslcommerz', label: 'Card / Bank', description: 'Credit/Debit card or bank transfer', icon: CreditCard },
];

const PaymentMethod = ({ selected, onSelect, onNext, onBack }: PaymentMethodProps) => {
  return (
    <div className='bg-white rounded-xl border border-gray-100 shadow-sm p-6'>
      <h2 className='text-lg font-semibold text-gray-800 mb-5'>Payment Method</h2>
      <div className='space-y-3'>
        {methods.map((m) => (
          <button
            key={m.value}
            onClick={() => onSelect(m.value)}
            className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition ${
              selected === m.value ? 'border-[#1ABA1A] bg-green-50/50' : 'border-gray-100 hover:border-gray-200'
            }`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selected === m.value ? 'bg-[#1ABA1A] text-white' : 'bg-gray-100 text-gray-500'}`}>
              <m.icon className='w-5 h-5' />
            </div>
            <div className='text-left'>
              <p className='text-sm font-semibold text-gray-800'>{m.label}</p>
              <p className='text-xs text-gray-500'>{m.description}</p>
            </div>
          </button>
        ))}
      </div>
      <div className='flex gap-3 mt-6'>
        <Button variant='outline' onClick={onBack} className='h-11 px-6 rounded-xl'>Back</Button>
        <Button className='bg-[#1ABA1A] hover:bg-green-600 text-white h-11 px-8 rounded-xl font-semibold' onClick={onNext}>
          Review Order
        </Button>
      </div>
    </div>
  );
};

export default PaymentMethod;
