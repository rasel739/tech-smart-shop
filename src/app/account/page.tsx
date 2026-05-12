'use client';

import { useAuth } from '@/context/auth-context';
import { useWishlist } from '@/context/wishlist-context';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { User, Mail, Package, Heart, LogOut } from 'lucide-react';
import ProductCard from '@/components/shared/product-card';

export default function AccountPage() {
  const { user, isAuthenticated, logout } = useAuth();
  const { items: wishlistItems } = useWishlist();
  const router = useRouter();

  if (!isAuthenticated) {
    return (
      <div className='min-h-screen bg-[#f0f2f5] flex items-center justify-center'>
        <div className='text-center'>
          <h1 className='text-xl font-bold text-gray-800 mb-2'>Please sign in</h1>
          <p className='text-gray-500 mb-4'>You need to be logged in to view your account.</p>
          <Link href='/login'>
            <Button className='bg-[#1ABA1A] hover:bg-green-600 text-white rounded-xl px-8'>Sign In</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-[#f0f2f5]'>
      <div className='container mx-auto max-w-7xl px-4 py-8 space-y-8'>
        <h1 className='text-2xl md:text-3xl font-bold text-gray-900'>My Account</h1>

        {/* Profile Card */}
        <div className='bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4'>
          <div className='w-16 h-16 rounded-full bg-[#1ABA1A]/10 flex items-center justify-center'>
            <User className='w-8 h-8 text-[#1ABA1A]' />
          </div>
          <div className='flex-1'>
            <h2 className='text-lg font-semibold text-gray-800'>{user?.name}</h2>
            <div className='flex items-center gap-1.5 text-sm text-gray-500'>
              <Mail className='w-3.5 h-3.5' />
              {user?.email}
            </div>
          </div>
          <Button variant='outline' className='text-red-500 border-red-200 hover:bg-red-50' onClick={() => { logout(); router.push('/'); }}>
            <LogOut className='w-4 h-4 mr-2' />
            Sign Out
          </Button>
        </div>

        {/* Quick Links */}
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
          <Link href='/orders' className='bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition flex items-center gap-4'>
            <div className='w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center'>
              <Package className='w-6 h-6 text-blue-500' />
            </div>
            <div>
              <h3 className='font-semibold text-gray-800'>My Orders</h3>
              <p className='text-xs text-gray-500'>Track and manage your orders</p>
            </div>
          </Link>
          <div className='bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex items-center gap-4'>
            <div className='w-12 h-12 rounded-full bg-red-50 flex items-center justify-center'>
              <Heart className='w-6 h-6 text-red-500' />
            </div>
            <div>
              <h3 className='font-semibold text-gray-800'>Wishlist</h3>
              <p className='text-xs text-gray-500'>{wishlistItems.length} saved items</p>
            </div>
          </div>
        </div>

        {/* Wishlist Products */}
        {wishlistItems.length > 0 && (
          <div>
            <h2 className='text-xl font-bold text-gray-900 mb-4'>My Wishlist</h2>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
              {wishlistItems.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
