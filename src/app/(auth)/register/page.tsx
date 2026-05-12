'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/auth-context';
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const passwordMatch = password === confirm;
  const isValid = name && email && password.length >= 6 && passwordMatch;

  const handleRegister = async () => {
    if (!isValid) return;
    setLoading(true);
    const success = await register(name, email, password);
    setLoading(false);
    if (success) router.push('/');
  };

  return (
    <div className='bg-white rounded-2xl shadow-lg border border-gray-100 p-8'>
      <h1 className='text-2xl font-bold text-gray-900 text-center mb-1'>Create Account</h1>
      <p className='text-sm text-gray-500 text-center mb-6'>Join Tech Smart Shop today</p>

      <div className='space-y-4'>
        <div>
          <label className='text-sm font-medium text-gray-600 mb-1 block'>Full Name</label>
          <div className='relative'>
            <User className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400' />
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder='John Doe' className='h-11 pl-10' />
          </div>
        </div>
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
            <Input value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Min 6 characters' className='h-11 pl-10 pr-10' type={showPw ? 'text' : 'password'} />
            <button onClick={() => setShowPw(!showPw)} className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400' aria-label='Toggle password'>
              {showPw ? <EyeOff className='w-4 h-4' /> : <Eye className='w-4 h-4' />}
            </button>
          </div>
        </div>
        <div>
          <label className='text-sm font-medium text-gray-600 mb-1 block'>Confirm Password</label>
          <div className='relative'>
            <Lock className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400' />
            <Input value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder='Repeat password' className='h-11 pl-10' type='password' />
          </div>
          {confirm && !passwordMatch && <p className='text-xs text-red-500 mt-1'>Passwords do not match</p>}
        </div>

        <Button onClick={handleRegister} disabled={loading || !isValid} className='w-full bg-[#1ABA1A] hover:bg-green-600 text-white h-11 rounded-xl font-semibold'>
          {loading ? 'Creating...' : 'Create Account'}
        </Button>
      </div>

      <p className='text-sm text-gray-500 text-center mt-6'>
        Already have an account?{' '}
        <Link href='/login' className='text-[#1ABA1A] font-semibold hover:underline'>Sign In</Link>
      </p>
    </div>
  );
}
