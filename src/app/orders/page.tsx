import Link from 'next/link';
import { Package, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function OrdersPage() {
  // Mock orders - in production these would come from an API
  const orders = [
    { id: 'ORD-2024001', date: '2024-12-15', status: 'Delivered', total: 154999, items: 2 },
    { id: 'ORD-2024002', date: '2024-12-20', status: 'Processing', total: 34999, items: 1 },
    { id: 'ORD-2024003', date: '2024-12-28', status: 'Shipped', total: 249999, items: 3 },
  ];

  const statusColors: Record<string, string> = {
    Delivered: 'bg-green-100 text-green-700',
    Processing: 'bg-amber-100 text-amber-700',
    Shipped: 'bg-blue-100 text-blue-700',
    Cancelled: 'bg-red-100 text-red-700',
  };

  return (
    <div className='min-h-screen bg-[#f0f2f5]'>
      <div className='container mx-auto max-w-4xl px-4 py-8'>
        <div className='flex items-center gap-3 mb-6'>
          <Link href='/account'>
            <Button variant='ghost' size='icon' className='rounded-full'><ArrowLeft className='w-5 h-5' /></Button>
          </Link>
          <h1 className='text-2xl font-bold text-gray-900'>My Orders</h1>
        </div>

        <div className='space-y-4'>
          {orders.map((order) => (
            <div key={order.id} className='bg-white rounded-xl border border-gray-100 shadow-sm p-5'>
              <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'>
                <div className='flex items-center gap-3'>
                  <div className='w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center'>
                    <Package className='w-5 h-5 text-gray-500' />
                  </div>
                  <div>
                    <p className='text-sm font-semibold text-gray-800'>{order.id}</p>
                    <p className='text-xs text-gray-400'>{order.date} · {order.items} item{order.items > 1 ? 's' : ''}</p>
                  </div>
                </div>
                <div className='flex items-center gap-3'>
                  <span className={`text-xs font-medium px-3 py-1 rounded-full ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                  <span className='text-sm font-bold text-gray-800'>৳{order.total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
