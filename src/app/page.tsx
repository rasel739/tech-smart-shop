import CarouselSlide from '@/components/home/carousel';
import Sidebar from '@/components/home/sidebar';
import Container from '@/components/layout/container';

export default function Home() {
  return (
    <div className='min-h-screen bg-[#e2e4eb] py-6'>
      <Container>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch'>
          <div className='flex flex-col'>
            <Sidebar />
          </div>
          <div className='flex '>
            <CarouselSlide />
          </div>
        </div>
      </Container>
    </div>
  );
}
