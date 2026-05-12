'use client';

import { Button } from '@/components/ui/button';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className='min-h-screen bg-[#f0f2f5] flex items-center justify-center px-4'>
      <div className='text-center max-w-md'>
        <div className='w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4'>
          <AlertTriangle className='w-10 h-10 text-red-500' />
        </div>
        <h1 className='text-2xl font-bold text-gray-800 mb-2'>Something went wrong</h1>
        <p className='text-gray-500 mb-6 text-sm'>{error.message || 'An unexpected error occurred. Please try again.'}</p>
        <Button onClick={reset} className='bg-[#1ABA1A] hover:bg-green-600 text-white rounded-xl px-6'>
          <RotateCcw className='w-4 h-4 mr-2' />
          Try Again
        </Button>
      </div>
    </div>
  );
}
