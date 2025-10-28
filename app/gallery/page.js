"use client";

import Navbar from '@/components/Navbar';
import InfiniteMenu from '@/components/InfiniteMenu';

export default function GalleryPage() {
  const menuItems = [
    { 
      image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?w=900&h=900&fit=crop',
      title: 'E-Commerce Platform',
      description: 'Modern online store with seamless checkout experience',
      link: '#'
    },
    { 
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=900&fit=crop',
      title: 'Corporate Website',
      description: 'Professional corporate presence with lead generation',
      link: '#'
    },
    { 
      image: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=900&h=900&fit=crop',
      title: 'Real Estate Portal',
      description: 'Property listings with advanced search functionality',
      link: '#'
    },
    { 
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&h=900&fit=crop',
      title: 'Restaurant Chain',
      description: 'Online ordering system with table reservations',
      link: '#'
    },
    { 
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&h=900&fit=crop',
      title: 'Medical Clinic',
      description: 'Healthcare website with appointment booking',
      link: '#'
    },
    { 
      image: 'https://images.unsplash.com/photo-1558769132-cb1aea48f9d?w=900&h=900&fit=crop',
      title: 'Fashion Boutique',
      description: 'Luxury fashion e-commerce with style guides',
      link: '#'
    },
    { 
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&h=900&fit=crop',
      title: 'Tech Startup',
      description: 'Innovative SaaS platform landing page',
      link: '#'
    },
    { 
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&h=900&fit=crop',
      title: 'Fitness Center',
      description: 'Gym and wellness center with class bookings',
      link: '#'
    },
  ];

  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      
      {/* Animated Grid Background */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Header */}
      <div className="relative z-10 pt-32 pb-16 px-6 text-center">
        <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.3em] uppercase text-white/60">
          Our Work
        </span>
        <h1 className="font-[family-name:var(--font-playfair)] text-5xl md:text-7xl font-bold text-white mt-4">
          Project Gallery
        </h1>
        <div className="w-20 h-px bg-white mx-auto mt-6"></div>
        <p className="font-[family-name:var(--font-cormorant)] text-xl text-white/80 mt-6 max-w-2xl mx-auto">
          Explore our portfolio of stunning websites designed for businesses across the UAE
        </p>
      </div>

      {/* InfiniteMenu Component */}
      <div className="relative z-10" style={{ width: '100%', height: '600px' }}>
        <InfiniteMenu items={menuItems} />
      </div>
    </main>
  );
}
