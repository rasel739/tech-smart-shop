'use client';

import { useState } from 'react';
import type { Metadata } from 'next';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

const contactInfo = [
  { icon: Phone, title: 'Phone', value: '(025) 3886 25 16', href: 'tel:02538862516' },
  { icon: Mail, title: 'Email', value: 'support@techsmartshop.com', href: 'mailto:support@techsmartshop.com' },
  { icon: MapPin, title: 'Address', value: 'Dhaka, Bangladesh', href: '#' },
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = () => {
    if (form.name && form.email && form.message) setSent(true);
  };

  return (
    <div className='min-h-screen bg-[#f0f2f5]'>
      <div className='container mx-auto max-w-5xl px-4 py-12 space-y-10'>
        <div className='text-center'>
          <h1 className='text-3xl md:text-4xl font-bold text-gray-900 mb-2'>Contact Us</h1>
          <p className='text-gray-500'>Have a question? We&apos;d love to hear from you.</p>
        </div>

        {/* Contact Cards */}
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
          {contactInfo.map((info) => (
            <a key={info.title} href={info.href} className='bg-white rounded-xl p-5 text-center border border-gray-100 shadow-sm hover:shadow-md transition'>
              <info.icon className='w-8 h-8 text-[#1ABA1A] mx-auto mb-2' />
              <h3 className='font-semibold text-gray-800 text-sm'>{info.title}</h3>
              <p className='text-xs text-gray-500 mt-1'>{info.value}</p>
            </a>
          ))}
        </div>

        {/* Form */}
        <div className='bg-white rounded-2xl border border-gray-100 shadow-sm p-8 max-w-2xl mx-auto'>
          {sent ? (
            <div className='text-center py-8'>
              <CheckCircle className='w-16 h-16 text-[#1ABA1A] mx-auto mb-4' />
              <h2 className='text-xl font-bold text-gray-800 mb-2'>Message Sent!</h2>
              <p className='text-gray-500 text-sm'>We&apos;ll get back to you within 24 hours.</p>
            </div>
          ) : (
            <div className='space-y-4'>
              <h2 className='text-lg font-semibold text-gray-800 mb-4'>Send a Message</h2>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                <div>
                  <label className='text-sm font-medium text-gray-600 mb-1 block'>Name *</label>
                  <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder='Your name' className='h-11' />
                </div>
                <div>
                  <label className='text-sm font-medium text-gray-600 mb-1 block'>Email *</label>
                  <Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder='you@example.com' className='h-11' type='email' />
                </div>
              </div>
              <div>
                <label className='text-sm font-medium text-gray-600 mb-1 block'>Subject</label>
                <Input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder='How can we help?' className='h-11' />
              </div>
              <div>
                <label className='text-sm font-medium text-gray-600 mb-1 block'>Message *</label>
                <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder='Tell us more...' rows={5} />
              </div>
              <Button onClick={handleSubmit} disabled={!form.name || !form.email || !form.message} className='bg-[#1ABA1A] hover:bg-green-600 text-white h-11 px-8 rounded-xl font-semibold'>
                <Send className='w-4 h-4 mr-2' />
                Send Message
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
