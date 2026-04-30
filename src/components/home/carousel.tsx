'use client';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Slider from 'react-slick';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';

const CarouselSlide = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  };

  const productItem = [
    {
      id: 1,
      name: 'Product 1',
      description: 'Description for Product 1',
      price: '$10.00',
      image: 'https://i.ibb.co.com/Frqs78s/product-image-1.png',
    },
    {
      id: 2,
      name: 'Product 2',
      description: 'Description for Product 2',
      price: '$20.00',
      image: 'https://i.ibb.co.com/Frqs78s/product-image-1.png',
    },
    {
      id: 3,
      name: 'Product 3',
      description: 'Description for Product 3',
      price: '$30.00',
      image: 'https://i.ibb.co.com/Frqs78s/product-image-1.png',
    },
  ];

  return (
    <div className='w-full'>
      <Slider {...settings}>
        {productItem.map((product) => (
          <div key={product.id}>
            <Card className='w-full h-full overflow-hidden'>
              {/* Fixed height container with relative positioning */}
              <div className='relative w-full h-100'>
                {/* Background image fills the container */}
                <Image src={product.image} alt={product.name} fill className='object-cover' />
                {/* Dark overlay so text is always readable */}
                <div className='absolute inset-0 bg-black/50' />
                {/* Text content sits on top of image + overlay */}
                <CardContent>
                  <div className='absolute inset-0 flex flex-col items-center justify-end p-6 gap-2'>
                    <h3 className='text-white text-2xl font-semibold drop-shadow'>
                      {product.name}
                    </h3>
                    <p className='text-white/80 text-sm drop-shadow'>{product.description}</p>
                    <p className='text-red-400 font-bold text-lg drop-shadow'>{product.price}</p>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default CarouselSlide;
