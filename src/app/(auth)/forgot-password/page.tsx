'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (email.includes('@')) setSent(true);
  };

  if (sent) {
    return (
      <div className='bg-white rounded-2xl shadow-lg border border-gray-100 p-8 text-center'>
        <div className='w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4'>
          <CheckCircle className='w-8 h-8 text-[#1ABA1A]' />
        </div>
        <h1 className='text-xl font-bold text-gray-900 mb-2'>Check Your Email</h1>
        <p className='text-sm text-gray-500 mb-6'>We&apos;ve sent a password reset link to {email}</p>
        <Link href='/login'>
          <Button variant='outline' className='rounded-xl'>Back to Login</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className='bg-white rounded-2xl shadow-lg border border-gray-100 p-8'>
      <h1 className='text-2xl font-bold text-gray-900 text-center mb-1'>Forgot Password</h1>
      <p className='text-sm text-gray-500 text-center mb-6'>Enter your email to receive a reset link</p>

      <div className='space-y-4'>
        <div>
          <label className='text-sm font-medium text-gray-600 mb-1 block'>Email</label>
          <div className='relative'>
            <Mail className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400' />
            <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder='you@example.com' className='h-11 pl-10' type='email' />
          </div>
        </div>
        <Button onClick={handleSubmit} disabled={!email.includes('@')} className='w-full bg-[#1ABA1A] hover:bg-green-600 text-white h-11 rounded-xl font-semibold'>
          Send Reset Link
        </Button>
      </div>

      <Link href='/login' className='flex items-center justify-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mt-6'>
        <ArrowLeft className='w-4 h-4' />
        Back to Login
      </Link>
    </div>
  );
}
