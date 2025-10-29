"use client";

import Navbar from '@/components/Navbar';
import InfiniteMenu from '@/components/InfiniteMenu';

export default function GalleryPage() {
  const menuItems = [
    { 
      image: '/Screenshot 2025-10-14 004645.png',
      title: 'Corporate Website',
      description: 'Professional business presence with modern design',
      link: 'https://google.com/'
    },
    { 
      image: '/Screenshot 2025-10-14 005243.png',
      title: 'E-Commerce Platform',
      description: 'Full-featured online store with payment integration',
      link: 'https://google.com/'
    },
    { 
      image: '/Screenshot 2025-10-14 005740.png',
      title: 'Real Estate Portal',
      description: 'Property listings with advanced search',
      link: 'https://google.com/'
    },
    { 
      image: '/Screenshot 2025-10-14 013453.png',
      title: 'Restaurant Website',
      description: 'Online ordering and table reservations',
      link: 'https://google.com/'
    },
    { 
      image: '/Screenshot 2025-10-14 104701.png',
      title: 'Medical Clinic',
      description: 'Healthcare services with appointment booking',
      link: 'https://google.com/'
    },
    { 
      image: '/Screenshot 2025-10-14 105547.png',
      title: 'Fashion Boutique',
      description: 'Luxury fashion e-commerce with style guides',
      link: 'https://google.com/'
    },
    { 
      image: '/Screenshot 2025-10-14 105655.png',
      title: 'Tech Startup',
      description: 'Innovative SaaS platform landing page',
      link: 'https://google.com/'
    },
    { 
      image: '/Screenshot 2025-10-14 111735.png',
      title: 'Fitness Center',
      description: 'Gym and wellness with class bookings',
      link: 'https://google.com/'
    }
  ];

  return (
    <main className="min-h-screen bg-black overflow-hidden">
      <Navbar />
      
      {/* Animated Grid Background */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Header */}
      <div className="relative z-10 pt-32 pb-12 px-6 text-center">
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
      <div className="relative z-10 w-full px-6 pb-16">
        <div className="max-w-7xl mx-auto" style={{ height: '600px', position: 'relative' }}>
          <InfiniteMenu items={menuItems} />
        </div>
      </div>
    </main>
  );
}