import { products } from '@/data/products';
import ProductCard from '@/components/shared/product-card';

interface RelatedProductsProps {
  categorySlug: string;
  currentProductId: string;
}

const RelatedProducts = ({ categorySlug, currentProductId }: RelatedProductsProps) => {
  const related = products
    .filter((p) => p.categorySlug === categorySlug && p.id !== currentProductId)
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section>
      <h2 className='text-xl font-bold text-gray-900 mb-5'>Related Products</h2>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
        {related.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default RelatedProducts;
