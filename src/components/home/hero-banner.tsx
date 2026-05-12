'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';

const slides = [
  {
    id: 1,
    title: 'Galaxy S24 Ultra',
    subtitle: 'AI-Powered Innovation',
    description: 'Experience the future with Galaxy AI. Titanium design, 200MP camera, and S Pen.',
    cta: 'Shop Now',
    href: '/products/samsung-galaxy-s24-ultra',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=1200&h=600&fit=crop',
    gradient: 'from-blue-900/80 via-blue-900/50 to-transparent',
    accent: '#3B82F6',
  },
  {
    id: 2,
    title: 'MacBook Pro M3',
    subtitle: 'Supercharged for Pros',
    description: 'The most powerful MacBook ever. M3 Max chip with 36GB unified memory.',
    cta: 'Explore',
    href: '/products/macbook-pro-16-m3-max',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200&h=600&fit=crop',
    gradient: 'from-gray-900/80 via-gray-900/50 to-transparent',
    accent: '#1ABA1A',
  },
  {
    id: 3,
    title: 'PlayStation 5',
    subtitle: 'Play Has No Limits',
    description: 'Lightning-fast SSD, haptic feedback, and adaptive triggers. Next-gen gaming awaits.',
    cta: 'Get Yours',
    href: '/products/playstation-5-slim',
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=1200&h=600&fit=crop',
    gradient: 'from-indigo-900/80 via-indigo-900/50 to-transparent',
    accent: '#6366F1',
  },
];

const HeroBanner = () => {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <div className='relative w-full h-[320px] sm:h-[420px] md:h-[480px] rounded-2xl overflow-hidden group'>
      {/* Background Image */}
      <Image
        src={slide.image}
        alt={slide.title}
        fill
        priority
        sizes='100vw'
        className='object-cover transition-transform duration-700'
      />

      {/* Gradient Overlay */}
      <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`} />

      {/* Content */}
      <div className='absolute inset-0 flex items-center px-8 md:px-16'>
        <div className='max-w-lg'>
          <span
            className='inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full mb-4 text-white'
            style={{ backgroundColor: slide.accent }}
          >
            {slide.subtitle}
          </span>
          <h1 className='text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-3 leading-tight drop-shadow-lg'>
            {slide.title}
          </h1>
          <p className='text-white/80 text-sm md:text-base mb-6 max-w-md leading-relaxed'>{slide.description}</p>
          <Link href={slide.href}>
            <Button
              className='px-8 py-3 text-sm font-bold rounded-full shadow-xl hover:scale-105 transition-transform text-white'
              style={{ backgroundColor: slide.accent }}
            >
              {slide.cta}
            </Button>
          </Link>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prev}
        className='absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition opacity-0 group-hover:opacity-100'
        aria-label='Previous slide'
      >
        <ChevronLeft className='w-5 h-5' />
      </button>
      <button
        onClick={next}
        className='absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition opacity-0 group-hover:opacity-100'
        aria-label='Next slide'
      >
        <ChevronRight className='w-5 h-5' />
      </button>

      {/* Dots */}
      <div className='absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2'>
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all ${i === current ? 'w-8 bg-white' : 'w-2 bg-white/50'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroBanner;
