import { Truck, Headphones, RotateCcw, ShieldCheck } from 'lucide-react';

const promos = [
  { icon: Truck, title: 'Free Shipping', description: 'On orders over ৳5,000' },
  { icon: Headphones, title: '24/7 Support', description: 'Dedicated customer service' },
  { icon: RotateCcw, title: '30 Days Return', description: 'Money back guarantee' },
  { icon: ShieldCheck, title: 'Secure Payment', description: '100% protected checkout' },
];

const PromoBar = () => {
  return (
    <section className='grid grid-cols-2 md:grid-cols-4 gap-4'>
      {promos.map((promo) => (
        <div
          key={promo.title}
          className='flex items-center gap-3 bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-shadow'
        >
          <div className='flex-shrink-0 w-11 h-11 rounded-full bg-green-50 flex items-center justify-center'>
            <promo.icon className='w-5 h-5 text-[#1ABA1A]' />
          </div>
          <div>
            <p className='text-sm font-semibold text-gray-800'>{promo.title}</p>
            <p className='text-xs text-gray-500'>{promo.description}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default PromoBar;
