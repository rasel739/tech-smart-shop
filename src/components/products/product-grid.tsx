import ProductCard from '@/components/shared/product-card';
import type { Product } from '@/types';

interface ProductGridProps {
  products: Product[];
  view: 'grid' | 'list';
}

const ProductGrid = ({ products, view }: ProductGridProps) => {
  if (products.length === 0) {
    return (
      <div className='flex flex-col items-center justify-center py-20 text-center'>
        <div className='w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4'>
          <span className='text-4xl'>🔍</span>
        </div>
        <h3 className='text-lg font-semibold text-gray-700 mb-1'>No products found</h3>
        <p className='text-sm text-gray-500'>Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  return (
    <div
      className={
        view === 'grid'
          ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'
          : 'flex flex-col gap-4'
      }
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
