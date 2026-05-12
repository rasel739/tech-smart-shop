'use client';

import { LayoutGrid, List } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ProductSortProps {
  sort: string;
  view: 'grid' | 'list';
  total: number;
  onSortChange: (sort: string) => void;
  onViewChange: (view: 'grid' | 'list') => void;
}

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'name-asc', label: 'Name: A-Z' },
];

const ProductSort = ({ sort, view, total, onSortChange, onViewChange }: ProductSortProps) => {
  return (
    <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white rounded-xl px-4 py-3 border border-gray-100 shadow-sm mb-5'>
      <p className='text-sm text-gray-500'>
        Showing <span className='font-semibold text-gray-800'>{total}</span> products
      </p>
      <div className='flex items-center gap-3'>
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className='text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-[#1ABA1A]/30'
          aria-label='Sort products'
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <div className='hidden sm:flex border border-gray-200 rounded-lg overflow-hidden'>
          <Button
            size='icon'
            variant='ghost'
            className={`w-8 h-8 rounded-none ${view === 'grid' ? 'bg-gray-100' : ''}`}
            onClick={() => onViewChange('grid')}
            aria-label='Grid view'
          >
            <LayoutGrid className='w-4 h-4' />
          </Button>
          <Button
            size='icon'
            variant='ghost'
            className={`w-8 h-8 rounded-none ${view === 'list' ? 'bg-gray-100' : ''}`}
            onClick={() => onViewChange('list')}
            aria-label='List view'
          >
            <List className='w-4 h-4' />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductSort;
