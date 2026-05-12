import Image from 'next/image';

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='min-h-screen bg-[#f0f2f5] flex items-center justify-center px-4 py-10'>
      <div className='w-full max-w-md'>
        {/* Logo */}
        <div className='text-center mb-6'>
          <Image src='/images/tech-smart-shop-logo-1.png' alt='Tech Smart Shop' width={48} height={48} className='mx-auto mb-2' />
          <h2 className='text-xl font-bold text-gray-800'>Tech Smart Shop</h2>
        </div>
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
