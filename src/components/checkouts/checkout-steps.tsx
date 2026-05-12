'use client';

import { Check } from 'lucide-react';

interface CheckoutStepsProps {
  current: number;
}

const steps = ['Shipping', 'Payment', 'Review'];

const CheckoutSteps = ({ current }: CheckoutStepsProps) => {
  return (
    <div className='flex items-center justify-center gap-0 mb-8'>
      {steps.map((step, i) => (
        <div key={step} className='flex items-center'>
          <div className='flex items-center gap-2'>
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition ${
                i < current
                  ? 'bg-[#1ABA1A] text-white'
                  : i === current
                    ? 'bg-[#1ABA1A] text-white ring-4 ring-green-100'
                    : 'bg-gray-100 text-gray-400'
              }`}
            >
              {i < current ? <Check className='w-4 h-4' /> : i + 1}
            </div>
            <span className={`text-sm font-medium ${i <= current ? 'text-gray-800' : 'text-gray-400'}`}>
              {step}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={`w-12 sm:w-20 h-0.5 mx-2 ${i < current ? 'bg-[#1ABA1A]' : 'bg-gray-200'}`} />
          )}
        </div>
      ))}
    </div>
  );
};

export default CheckoutSteps;
