'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, CheckCircle } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className='relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1ABA1A] via-emerald-500 to-teal-500 px-6 py-12 md:px-16 md:py-16'>
      {/* Decorative circles */}
      <div className='absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full' />
      <div className='absolute -bottom-20 -left-10 w-60 h-60 bg-white/5 rounded-full' />

      <div className='relative max-w-2xl mx-auto text-center'>
        <div className='inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 mb-4'>
          <Mail className='w-4 h-4 text-white' />
          <span className='text-white text-xs font-semibold uppercase tracking-wider'>Newsletter</span>
        </div>
        <h2 className='text-2xl md:text-3xl font-bold text-white mb-2'>Stay in the Loop</h2>
        <p className='text-white/80 text-sm md:text-base mb-8'>
          Get exclusive deals, new arrivals, and tech tips delivered to your inbox.
        </p>

        {subscribed ? (
          <div className='flex items-center justify-center gap-2 text-white'>
            <CheckCircle className='w-5 h-5' />
            <span className='font-semibold'>Thanks for subscribing!</span>
          </div>
        ) : (
          <div className='flex flex-col sm:flex-row gap-3 max-w-md mx-auto'>
            <Input
              type='email'
              placeholder='Enter your email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className='bg-white/90 border-0 h-12 rounded-full px-5 text-gray-800 placeholder:text-gray-400 flex-1'
            />
            <Button
              onClick={handleSubscribe}
              className='bg-gray-900 hover:bg-gray-800 text-white h-12 px-8 rounded-full font-semibold shadow-lg'
            >
              Subscribe
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Newsletter;
