import { getTrendingProducts } from '@/data/products';
import ProductCard from '@/components/shared/product-card';
import SectionHeader from '@/components/shared/section-header';

const TrendingProducts = () => {
  const products = getTrendingProducts().slice(0, 8);

  return (
    <section>
      <SectionHeader
        title='Trending Now'
        subtitle='Most popular products this week'
        viewAllHref='/products?sort=rating'
        viewAllLabel='See All Trending'
      />
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default TrendingProducts;
