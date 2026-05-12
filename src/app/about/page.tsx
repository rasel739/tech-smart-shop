import type { Metadata } from 'next';
import Image from 'next/image';
import { Users, Award, Truck, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Tech Smart Shop - your trusted tech retailer in Bangladesh.',
};

const stats = [
  { icon: Users, value: '50K+', label: 'Happy Customers' },
  { icon: Award, value: '500+', label: 'Products' },
  { icon: Truck, value: '64', label: 'Districts Covered' },
  { icon: ShieldCheck, value: '99.9%', label: 'Satisfaction Rate' },
];

export default function AboutPage() {
  return (
    <div className='min-h-screen bg-[#f0f2f5]'>
      <div className='container mx-auto max-w-5xl px-4 py-12 space-y-12'>
        {/* Hero */}
        <div className='text-center'>
          <h1 className='text-3xl md:text-4xl font-bold text-gray-900 mb-3'>About Tech Smart Shop</h1>
          <p className='text-gray-500 max-w-2xl mx-auto'>
            We&apos;re on a mission to make the latest technology accessible to everyone in Bangladesh
            with competitive prices and exceptional service.
          </p>
        </div>

        {/* Stats */}
        <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
          {stats.map((stat) => (
            <div key={stat.label} className='bg-white rounded-xl p-5 text-center border border-gray-100 shadow-sm'>
              <stat.icon className='w-8 h-8 text-[#1ABA1A] mx-auto mb-2' />
              <div className='text-2xl font-bold text-gray-800'>{stat.value}</div>
              <div className='text-xs text-gray-500'>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Story */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 items-center'>
          <div className='relative h-72 rounded-2xl overflow-hidden'>
            <Image
              src='https://images.unsplash.com/photo-1556761175-4b46a572b786?w=600&h=400&fit=crop'
              alt='Our team at work'
              fill
              sizes='(max-width: 768px) 100vw, 50vw'
              className='object-cover'
            />
          </div>
          <div>
            <h2 className='text-2xl font-bold text-gray-900 mb-3'>Our Story</h2>
            <p className='text-gray-600 text-sm leading-relaxed mb-4'>
              Founded in 2020, Tech Smart Shop started with a simple vision: to bring authentic,
              high-quality tech products to every corner of Bangladesh at fair prices.
            </p>
            <p className='text-gray-600 text-sm leading-relaxed mb-4'>
              Today, we serve over 50,000 customers across all 64 districts, offering everything
              from the latest smartphones and laptops to gaming gear and smart home devices.
            </p>
            <p className='text-gray-600 text-sm leading-relaxed'>
              Our team of 100+ dedicated professionals ensures every order is handled with care,
              from selection to delivery. We&apos;re not just a store — we&apos;re your tech partner.
            </p>
          </div>
        </div>

        {/* Values */}
        <div>
          <h2 className='text-2xl font-bold text-gray-900 text-center mb-6'>Our Values</h2>
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
            {[
              { title: 'Authenticity', desc: 'Every product is 100% genuine with official warranty and support.' },
              { title: 'Customer First', desc: 'Your satisfaction is our top priority with 24/7 support and easy returns.' },
              { title: 'Innovation', desc: 'We constantly evolve to bring you the newest tech and best shopping experience.' },
            ].map((val) => (
              <div key={val.title} className='bg-white rounded-xl p-5 border border-gray-100 shadow-sm'>
                <h3 className='font-semibold text-gray-800 mb-2'>{val.title}</h3>
                <p className='text-sm text-gray-500'>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
