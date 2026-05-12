import Image from 'next/image';
import Link from 'next/link';
import { categories } from '@/data/categories';
import SectionHeader from '@/components/shared/section-header';

const CategoryGrid = () => {
  return (
    <section>
      <SectionHeader
        title='Shop by Category'
        subtitle='Find exactly what you need'
        viewAllHref='/products'
      />
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4'>
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/products?category=${cat.slug}`}
            className='group relative rounded-xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300'
          >
            <div className='relative h-36 sm:h-44'>
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes='(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw'
                className='object-cover group-hover:scale-110 transition-transform duration-500'
              />
              <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent' />
            </div>
            <div className='absolute bottom-0 left-0 right-0 p-3'>
              <h3 className='text-white font-semibold text-sm'>{cat.name}</h3>
              <p className='text-white/70 text-xs'>{cat.productCount} Products</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
