import HeroBanner from '@/components/home/hero-banner';
import CategoryGrid from '@/components/home/category-grid';
import TrendingProducts from '@/components/home/trending-products';
import FeaturedProducts from '@/components/home/featured-products';
import Newsletter from '@/components/home/newsletter';
import PromoBar from '@/components/home/promo-bar';

export default function Home() {
  return (
    <div className='min-h-screen bg-[#f0f2f5]'>
      <div className='container mx-auto px-4 py-6 space-y-12 max-w-7xl'>
        {/* Hero Banner */}
        <HeroBanner />

        {/* Promo Bar */}
        <PromoBar />

        {/* Shop by Category */}
        <CategoryGrid />

        {/* Trending Products */}
        <TrendingProducts />

        {/* Featured Deals */}
        <FeaturedProducts />

        {/* Newsletter */}
        <Newsletter />
      </div>
    </div>
  );
}
