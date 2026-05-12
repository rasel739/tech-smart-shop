'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/auth-context';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    const success = await login(email, password);
    setLoading(false);
    if (success) router.push('/');
  };

  return (
    <div className='bg-white rounded-2xl shadow-lg border border-gray-100 p-8'>
      <h1 className='text-2xl font-bold text-gray-900 text-center mb-1'>Welcome Back</h1>
      <p className='text-sm text-gray-500 text-center mb-6'>Sign in to your account</p>

      <div className='space-y-4'>
        <div>
          <label className='text-sm font-medium text-gray-600 mb-1 block'>Email</label>
          <div className='relative'>
            <Mail className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400' />
            <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder='you@example.com' className='h-11 pl-10' type='email' />
          </div>
        </div>
        <div>
          <label className='text-sm font-medium text-gray-600 mb-1 block'>Password</label>
          <div className='relative'>
            <Lock className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400' />
            <Input value={password} onChange={(e) => setPassword(e.target.value)} placeholder='••••••••' className='h-11 pl-10 pr-10' type={showPw ? 'text' : 'password'} />
            <button onClick={() => setShowPw(!showPw)} className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600' aria-label='Toggle password'>
              {showPw ? <EyeOff className='w-4 h-4' /> : <Eye className='w-4 h-4' />}
            </button>
          </div>
        </div>

        <div className='flex justify-end'>
          <Link href='/forgot-password' className='text-xs text-[#1ABA1A] hover:underline'>Forgot Password?</Link>
        </div>

        <Button onClick={handleLogin} disabled={loading || !email || !password} className='w-full bg-[#1ABA1A] hover:bg-green-600 text-white h-11 rounded-xl font-semibold'>
          {loading ? 'Signing in...' : 'Sign In'}
        </Button>
      </div>

      <p className='text-sm text-gray-500 text-center mt-6'>
        Don&apos;t have an account?{' '}
        <Link href='/register' className='text-[#1ABA1A] font-semibold hover:underline'>Sign Up</Link>
      </p>
    </div>
  );
}
