import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className='min-h-screen bg-[#f0f2f5] flex items-center justify-center px-4'>
      <div className='text-center max-w-md'>
        <div className='text-8xl font-extrabold text-[#1ABA1A]/20 mb-4'>404</div>
        <h1 className='text-2xl font-bold text-gray-800 mb-2'>Page Not Found</h1>
        <p className='text-gray-500 mb-6 text-sm'>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className='flex flex-col sm:flex-row gap-3 justify-center'>
          <Link href='/'>
            <Button className='bg-[#1ABA1A] hover:bg-green-600 text-white rounded-xl px-6'>
              <Home className='w-4 h-4 mr-2' />
              Go Home
            </Button>
          </Link>
          <Link href='/products'>
            <Button variant='outline' className='rounded-xl px-6'>
              <Search className='w-4 h-4 mr-2' />
              Browse Products
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
