'use client';

import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { products } from '@/data/products';
import ProductFilters from '@/components/products/product-filters';
import ProductSort from '@/components/products/product-sort';
import ProductGrid from '@/components/products/product-grid';

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || '';

  const [category, setCategory] = useState(initialCategory);
  const [brand, setBrand] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500000]);
  const [sort, setSort] = useState('newest');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let result = [...products];

    if (category) result = result.filter((p) => p.categorySlug === category);
    if (brand) result = result.filter((p) => p.brand.toLowerCase() === brand);
    if (priceRange[0] > 0) result = result.filter((p) => p.price >= priceRange[0]);
    if (priceRange[1] < 500000) result = result.filter((p) => p.price <= priceRange[1]);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      );
    }

    switch (sort) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'name-asc': result.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return result;
  }, [category, brand, priceRange, sort, search]);

  return (
    <div className='min-h-screen bg-[#f0f2f5]'>
      <div className='container mx-auto max-w-7xl px-4 py-6'>
        {/* Page Header */}
        <div className='mb-6'>
          <h1 className='text-2xl md:text-3xl font-bold text-gray-900'>Products</h1>
          <p className='text-sm text-gray-500 mt-1'>Browse our entire collection of tech products</p>
        </div>

        {/* Search */}
        <div className='mb-5'>
          <input
            type='text'
            placeholder='Search products...'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className='w-full max-w-md bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1ABA1A]/30'
          />
        </div>

        <div className='flex flex-col lg:flex-row gap-6'>
          {/* Filters Sidebar */}
          <ProductFilters
            selectedCategory={category}
            selectedBrand={brand}
            priceRange={priceRange}
            onCategoryChange={setCategory}
            onBrandChange={setBrand}
            onPriceChange={setPriceRange}
            onClear={() => { setCategory(''); setBrand(''); setPriceRange([0, 500000]); }}
          />

          {/* Product Grid */}
          <div className='flex-1'>
            <ProductSort sort={sort} view={view} total={filtered.length} onSortChange={setSort} onViewChange={setView} />
            <ProductGrid products={filtered} view={view} />
          </div>
        </div>
      </div>
    </div>
  );
}
