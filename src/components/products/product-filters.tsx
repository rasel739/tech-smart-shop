'use client';

import { categories } from '@/data/categories';
import { brands } from '@/data/categories';
import { Button } from '@/components/ui/button';
import { SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';

interface ProductFiltersProps {
  selectedCategory: string;
  selectedBrand: string;
  priceRange: [number, number];
  onCategoryChange: (cat: string) => void;
  onBrandChange: (brand: string) => void;
  onPriceChange: (range: [number, number]) => void;
  onClear: () => void;
}

const ProductFilters = ({
  selectedCategory,
  selectedBrand,
  priceRange,
  onCategoryChange,
  onBrandChange,
  onPriceChange,
  onClear,
}: ProductFiltersProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const hasFilters = selectedCategory || selectedBrand || priceRange[0] > 0 || priceRange[1] < 500000;

  const filterContent = (
    <div className='space-y-6'>
      {/* Header */}
      <div className='flex items-center justify-between'>
        <h3 className='font-semibold text-gray-800 flex items-center gap-2'>
          <SlidersHorizontal className='w-4 h-4' />
          Filters
        </h3>
        {hasFilters && (
          <Button variant='ghost' size='sm' onClick={onClear} className='text-xs text-red-500 hover:text-red-600'>
            <X className='w-3 h-3 mr-1' />
            Clear
          </Button>
        )}
      </div>

      {/* Categories */}
      <div>
        <h4 className='text-sm font-medium text-gray-700 mb-2'>Category</h4>
        <div className='space-y-1'>
          <button
            onClick={() => onCategoryChange('')}
            className={`block w-full text-left text-sm px-3 py-1.5 rounded-lg transition ${!selectedCategory ? 'bg-[#1ABA1A]/10 text-[#1ABA1A] font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => onCategoryChange(cat.slug)}
              className={`block w-full text-left text-sm px-3 py-1.5 rounded-lg transition ${selectedCategory === cat.slug ? 'bg-[#1ABA1A]/10 text-[#1ABA1A] font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              {cat.name}
              <span className='text-xs text-gray-400 ml-1'>({cat.productCount})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div>
        <h4 className='text-sm font-medium text-gray-700 mb-2'>Brand</h4>
        <div className='space-y-1 max-h-48 overflow-y-auto'>
          <button
            onClick={() => onBrandChange('')}
            className={`block w-full text-left text-sm px-3 py-1.5 rounded-lg transition ${!selectedBrand ? 'bg-[#1ABA1A]/10 text-[#1ABA1A] font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            All Brands
          </button>
          {brands.map((brand) => (
            <button
              key={brand.slug}
              onClick={() => onBrandChange(brand.slug)}
              className={`block w-full text-left text-sm px-3 py-1.5 rounded-lg transition ${selectedBrand === brand.slug ? 'bg-[#1ABA1A]/10 text-[#1ABA1A] font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              {brand.name}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className='text-sm font-medium text-gray-700 mb-2'>Price Range</h4>
        <div className='space-y-3'>
          <div className='flex gap-2'>
            <div className='flex-1'>
              <label className='text-xs text-gray-500'>Min (৳)</label>
              <input
                type='number'
                value={priceRange[0]}
                onChange={(e) => onPriceChange([Number(e.target.value), priceRange[1]])}
                className='w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm'
                min={0}
              />
            </div>
            <div className='flex-1'>
              <label className='text-xs text-gray-500'>Max (৳)</label>
              <input
                type='number'
                value={priceRange[1]}
                onChange={(e) => onPriceChange([priceRange[0], Number(e.target.value)])}
                className='w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm'
                min={0}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className='lg:hidden mb-4'>
        <Button variant='outline' onClick={() => setMobileOpen(!mobileOpen)} className='w-full'>
          <SlidersHorizontal className='w-4 h-4 mr-2' />
          {mobileOpen ? 'Hide Filters' : 'Show Filters'}
        </Button>
      </div>

      {/* Mobile Filter Panel */}
      {mobileOpen && (
        <div className='lg:hidden bg-white rounded-xl p-4 border border-gray-100 shadow-sm mb-4'>
          {filterContent}
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className='hidden lg:block w-64 flex-shrink-0'>
        <div className='bg-white rounded-xl p-5 border border-gray-100 shadow-sm sticky top-28'>
          {filterContent}
        </div>
      </aside>
    </>
  );
};

export default ProductFilters;
