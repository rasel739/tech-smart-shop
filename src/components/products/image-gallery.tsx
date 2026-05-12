'use client';

import Image from 'next/image';
import { useState } from 'react';

interface ImageGalleryProps {
  images: string[];
  name: string;
}

const ImageGallery = ({ images, name }: ImageGalleryProps) => {
  const [selected, setSelected] = useState(0);

  return (
    <div className='space-y-3'>
      {/* Main Image */}
      <div className='relative aspect-square rounded-xl overflow-hidden bg-gray-50 border border-gray-100'>
        <Image
          src={images[selected]}
          alt={name}
          fill
          sizes='(max-width: 768px) 100vw, 50vw'
          className='object-cover'
          priority
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className='flex gap-2'>
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition ${i === selected ? 'border-[#1ABA1A]' : 'border-gray-200 hover:border-gray-300'}`}
              aria-label={`View image ${i + 1}`}
            >
              <Image src={img} alt={`${name} ${i + 1}`} fill sizes='64px' className='object-cover' />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageGallery;
