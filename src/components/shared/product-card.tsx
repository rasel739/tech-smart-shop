'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Product } from '@/types';
import { formatPrice } from '@/data/products';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';
import { memo } from 'react';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className='group bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col'>
      {/* Image Section */}
      <div className='relative aspect-square overflow-hidden bg-gray-50'>
        <Link href={`/products/${product.slug}`}>
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
            className='object-cover group-hover:scale-110 transition-transform duration-500'
          />
        </Link>

        {/* Badges */}
        <div className='absolute top-3 left-3 flex flex-col gap-1.5'>
          {discount > 0 && (
            <span className='bg-red-500 text-white text-[11px] font-bold px-2 py-0.5 rounded-full'>
              -{discount}%
            </span>
          )}
          {product.isNew && (
            <span className='bg-blue-500 text-white text-[11px] font-bold px-2 py-0.5 rounded-full'>NEW</span>
          )}
        </div>

        {/* Quick Actions */}
        <div className='absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300'>
          <Button
            size='icon'
            variant='secondary'
            className={`w-8 h-8 rounded-full shadow-md ${wishlisted ? 'bg-red-50 text-red-500' : 'bg-white/90 text-gray-600 hover:text-red-500'}`}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            onClick={() => (wishlisted ? removeFromWishlist(product.id) : addToWishlist(product))}
          >
            <Heart className='w-4 h-4' fill={wishlisted ? 'currentColor' : 'none'} />
          </Button>
          <Link href={`/products/${product.slug}`}>
            <Button
              size='icon'
              variant='secondary'
              className='w-8 h-8 rounded-full bg-white/90 text-gray-600 hover:text-[#1ABA1A] shadow-md'
              aria-label='Quick view'
            >
              <Eye className='w-4 h-4' />
            </Button>
          </Link>
        </div>

        {/* Add to Cart Overlay */}
        <div className='absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300'>
          <Button
            className='w-full bg-[#1ABA1A] hover:bg-green-600 text-white rounded-lg text-sm font-semibold shadow-lg'
            onClick={() => addToCart(product)}
          >
            <ShoppingCart className='w-4 h-4 mr-2' />
            Add to Cart
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className='p-4 flex flex-col flex-1'>
        <p className='text-xs text-gray-400 uppercase tracking-wider mb-1'>{product.brand}</p>
        <Link href={`/products/${product.slug}`}>
          <h3 className='text-sm font-semibold text-gray-800 line-clamp-2 hover:text-[#1ABA1A] transition-colors leading-snug'>
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className='flex items-center gap-1 mt-2'>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`}
            />
          ))}
          <span className='text-xs text-gray-400 ml-1'>({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className='flex items-center gap-2 mt-auto pt-3'>
          <span className='text-lg font-bold text-[#1ABA1A]'>{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className='text-sm text-gray-400 line-through'>{formatPrice(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default memo(ProductCard);
