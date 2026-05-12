'use client';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import type { ShippingAddress } from '@/types';

interface ShippingFormProps {
  data: ShippingAddress;
  onChange: (data: ShippingAddress) => void;
  onNext: () => void;
}

const ShippingForm = ({ data, onChange, onNext }: ShippingFormProps) => {
  const update = (field: keyof ShippingAddress, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const isValid = data.fullName && data.phone && data.address && data.city && data.district && data.postalCode;

  return (
    <div className='bg-white rounded-xl border border-gray-100 shadow-sm p-6'>
      <h2 className='text-lg font-semibold text-gray-800 mb-5'>Shipping Information</h2>
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
        <div>
          <label className='text-sm font-medium text-gray-600 mb-1 block'>Full Name *</label>
          <Input value={data.fullName} onChange={(e) => update('fullName', e.target.value)} placeholder='John Doe' className='h-11' />
        </div>
        <div>
          <label className='text-sm font-medium text-gray-600 mb-1 block'>Phone *</label>
          <Input value={data.phone} onChange={(e) => update('phone', e.target.value)} placeholder='+880 1XXX XXXXXX' className='h-11' />
        </div>
        <div className='sm:col-span-2'>
          <label className='text-sm font-medium text-gray-600 mb-1 block'>Address *</label>
          <Input value={data.address} onChange={(e) => update('address', e.target.value)} placeholder='House, Road, Area' className='h-11' />
        </div>
        <div>
          <label className='text-sm font-medium text-gray-600 mb-1 block'>City *</label>
          <Input value={data.city} onChange={(e) => update('city', e.target.value)} placeholder='Dhaka' className='h-11' />
        </div>
        <div>
          <label className='text-sm font-medium text-gray-600 mb-1 block'>District *</label>
          <Input value={data.district} onChange={(e) => update('district', e.target.value)} placeholder='Dhaka' className='h-11' />
        </div>
        <div>
          <label className='text-sm font-medium text-gray-600 mb-1 block'>Postal Code *</label>
          <Input value={data.postalCode} onChange={(e) => update('postalCode', e.target.value)} placeholder='1000' className='h-11' />
        </div>
      </div>
      <Button
        className='mt-6 bg-[#1ABA1A] hover:bg-green-600 text-white h-11 px-8 rounded-xl font-semibold'
        onClick={onNext}
        disabled={!isValid}
      >
        Continue to Payment
      </Button>
    </div>
  );
};

export default ShippingForm;
