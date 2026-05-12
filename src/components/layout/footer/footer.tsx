import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = {
  shop: [
    { label: 'Laptops', href: '/products?category=laptops' },
    { label: 'Smartphones', href: '/products?category=smartphones' },
    { label: 'Accessories', href: '/products?category=accessories' },
    { label: 'Gaming & VR', href: '/products?category=gaming-vr' },
    { label: 'Cameras', href: '/products?category=cameras' },
    { label: 'Audio', href: '/products?category=audio' },
  ],
  support: [
    { label: 'Help Center', href: '/contact' },
    { label: 'Track Order', href: '/orders' },
    { label: 'Returns & Refunds', href: '/contact' },
    { label: 'Shipping Info', href: '/about' },
    { label: 'FAQs', href: '/contact' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Careers', href: '/about' },
    { label: 'Privacy Policy', href: '/about' },
    { label: 'Terms of Service', href: '/about' },
  ],
};

const socials = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

const Footer = () => {
  return (
    <footer className='bg-gray-900 text-gray-300'>
      {/* Main Footer */}
      <div className='container mx-auto max-w-7xl px-4 py-12'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          {/* Brand */}
          <div>
            <Link href='/' className='flex items-center gap-2 mb-4'>
              <Image src='/images/tech-smart-shop-logo-1.png' alt='Tech Smart Shop' width={32} height={32} />
              <span className='text-white font-bold text-lg'>Tech Smart Shop</span>
            </Link>
            <p className='text-sm text-gray-400 leading-relaxed mb-4'>
              Your one-stop destination for the latest tech gadgets, smartphones, laptops, and accessories.
              Fast delivery across Bangladesh.
            </p>
            <div className='space-y-2 text-sm'>
              <div className='flex items-center gap-2'>
                <Phone className='w-4 h-4 text-[#1ABA1A]' />
                <span>(025) 3886 25 16</span>
              </div>
              <div className='flex items-center gap-2'>
                <Mail className='w-4 h-4 text-[#1ABA1A]' />
                <span>support@techsmartshop.com</span>
              </div>
              <div className='flex items-center gap-2'>
                <MapPin className='w-4 h-4 text-[#1ABA1A]' />
                <span>Dhaka, Bangladesh</span>
              </div>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className='text-white font-semibold mb-4'>Shop</h3>
            <ul className='space-y-2'>
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className='text-sm hover:text-[#1ABA1A] transition-colors'>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className='text-white font-semibold mb-4'>Customer Service</h3>
            <ul className='space-y-2'>
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className='text-sm hover:text-[#1ABA1A] transition-colors'>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className='text-white font-semibold mb-4'>Company</h3>
            <ul className='space-y-2'>
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className='text-sm hover:text-[#1ABA1A] transition-colors'>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className='border-t border-gray-800'>
        <div className='container mx-auto max-w-7xl px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-4'>
          <p className='text-xs text-gray-500'>
            © {new Date().getFullYear()} Tech Smart Shop. All rights reserved.
          </p>
          <div className='flex items-center gap-3'>
            {socials.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className='w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#1ABA1A] transition-colors'
              >
                <social.icon className='w-4 h-4' />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
