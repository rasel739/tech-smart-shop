export default function Loading() {
  return (
    <div className='min-h-screen bg-[#f0f2f5] flex items-center justify-center'>
      <div className='flex flex-col items-center gap-4'>
        <div className='relative w-12 h-12'>
          <div className='absolute inset-0 rounded-full border-4 border-gray-200' />
          <div className='absolute inset-0 rounded-full border-4 border-t-[#1ABA1A] animate-spin' />
        </div>
        <p className='text-sm text-gray-500 font-medium'>Loading...</p>
      </div>
    </div>
  );
}
