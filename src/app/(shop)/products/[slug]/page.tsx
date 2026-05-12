'use client';

import { use } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ShoppingCart, Heart, Star, Truck, ShieldCheck, RotateCcw, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getProductBySlug, formatPrice } from '@/data/products';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';
import ImageGallery from '@/components/products/image-gallery';
import ProductSpecs from '@/components/products/product-specs';
import RelatedProducts from '@/components/products/related-products';

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className='min-h-screen bg-[#f0f2f5]'>
      <div className='container mx-auto max-w-7xl px-4 py-6 space-y-8'>
        {/* Breadcrumb */}
        <nav className='flex items-center gap-1.5 text-sm text-gray-500'>
          <Link href='/' className='hover:text-[#1ABA1A]'>Home</Link>
          <ChevronRight className='w-3.5 h-3.5' />
          <Link href='/products' className='hover:text-[#1ABA1A]'>Products</Link>
          <ChevronRight className='w-3.5 h-3.5' />
          <Link href={`/products?category=${product.categorySlug}`} className='hover:text-[#1ABA1A]'>{product.category}</Link>
          <ChevronRight className='w-3.5 h-3.5' />
          <span className='text-gray-800 font-medium truncate max-w-[200px]'>{product.name}</span>
        </nav>

        {/* Product Details */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          {/* Image Gallery */}
          <ImageGallery images={product.images} name={product.name} />

          {/* Product Info */}
          <div className='space-y-5'>
            <div>
              <p className='text-sm text-[#1ABA1A] font-medium uppercase tracking-wider'>{product.brand}</p>
              <h1 className='text-2xl md:text-3xl font-bold text-gray-900 mt-1'>{product.name}</h1>
            </div>

            {/* Rating */}
            <div className='flex items-center gap-2'>
              <div className='flex'>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`}
                  />
                ))}
              </div>
              <span className='text-sm text-gray-500'>
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className='flex items-baseline gap-3'>
              <span className='text-3xl font-bold text-[#1ABA1A]'>{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className='text-lg text-gray-400 line-through'>{formatPrice(product.originalPrice)}</span>
                  <span className='bg-red-100 text-red-600 text-xs font-bold px-2 py-0.5 rounded-full'>-{discount}%</span>
                </>
              )}
            </div>

            {/* Description */}
            <p className='text-gray-600 text-sm leading-relaxed'>{product.description}</p>

            {/* Stock */}
            <div className='flex items-center gap-2'>
              <div className={`w-2 h-2 rounded-full ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`} />
              <span className='text-sm font-medium'>
                {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
              </span>
            </div>

            {/* Actions */}
            <div className='flex gap-3 pt-2'>
              <Button
                className='flex-1 bg-[#1ABA1A] hover:bg-green-600 text-white h-12 rounded-xl font-semibold text-base shadow-lg'
                onClick={() => addToCart(product)}
                disabled={product.stock === 0}
              >
                <ShoppingCart className='w-5 h-5 mr-2' />
                Add to Cart
              </Button>
              <Button
                variant='outline'
                className={`h-12 w-12 rounded-xl ${wishlisted ? 'border-red-200 text-red-500' : ''}`}
                onClick={() => wishlisted ? removeFromWishlist(product.id) : addToWishlist(product)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart className='w-5 h-5' fill={wishlisted ? 'currentColor' : 'none'} />
              </Button>
            </div>

            {/* Trust Badges */}
            <div className='grid grid-cols-3 gap-3 pt-3 border-t border-gray-100'>
              {[
                { icon: Truck, label: 'Free Shipping' },
                { icon: ShieldCheck, label: 'Secure Payment' },
                { icon: RotateCcw, label: '30-Day Return' },
              ].map((badge) => (
                <div key={badge.label} className='flex flex-col items-center gap-1 text-center'>
                  <badge.icon className='w-5 h-5 text-[#1ABA1A]' />
                  <span className='text-xs text-gray-500'>{badge.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Specifications */}
        <ProductSpecs specifications={product.specifications} />

        {/* Related Products */}
        <RelatedProducts categorySlug={product.categorySlug} currentProductId={product.id} />
      </div>
    </div>
  );
}
