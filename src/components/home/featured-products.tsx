import { getFeaturedProducts } from '@/data/products';
import ProductCard from '@/components/shared/product-card';
import SectionHeader from '@/components/shared/section-header';

const FeaturedProducts = () => {
  const products = getFeaturedProducts().slice(0, 4);

  return (
    <section>
      <SectionHeader
        title='Featured Deals'
        subtitle='Handpicked products with the best discounts'
        viewAllHref='/products?featured=true'
      />
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;
