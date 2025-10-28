"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-black/80 backdrop-blur-md border-b border-white/10' 
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-white tracking-tight">
              EWBEW
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-12">
            <a 
              href="#services" 
              className="font-[family-name:var(--font-montserrat)] text-sm uppercase tracking-widest text-white/80 hover:text-white transition-colors"
            >
              Services
            </a>
            <a 
              href="#solutions" 
              className="font-[family-name:var(--font-montserrat)] text-sm uppercase tracking-widest text-white/80 hover:text-white transition-colors"
            >
              Solutions
            </a>
            <Link 
              href="/gallery" 
              className="font-[family-name:var(--font-montserrat)] text-sm uppercase tracking-widest text-white/80 hover:text-white transition-colors"
            >
              Gallery
            </Link>
            <a 
              href="#about" 
              className="font-[family-name:var(--font-montserrat)] text-sm uppercase tracking-widest text-white/80 hover:text-white transition-colors"
            >
              About
            </a>
            <a 
              href="#contact" 
              className="font-[family-name:var(--font-montserrat)] text-sm uppercase tracking-widest text-white/80 hover:text-white transition-colors"
            >
              Contact
            </a>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="font-[family-name:var(--font-montserrat)] px-8 py-3 bg-white text-black hover:bg-white/90 rounded-sm font-medium tracking-wider text-xs uppercase transition-all">
              Get Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span
                className={`block h-0.5 w-full bg-white transition-all duration-300 ${
                  mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`block h-0.5 w-full bg-white transition-all duration-300 ${
                  mobileMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block h-0.5 w-full bg-white transition-all duration-300 ${
                  mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ${
            mobileMenuOpen ? 'max-h-96 opacity-100 mt-8' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="flex flex-col space-y-6 pb-6 border-t border-white/10 pt-6">
            <a
              href="#services"
              className="font-[family-name:var(--font-montserrat)] text-sm uppercase tracking-widest text-white/80 hover:text-white transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </a>
            <a
              href="#solutions"
              className="font-[family-name:var(--font-montserrat)] text-sm uppercase tracking-widest text-white/80 hover:text-white transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Solutions
            </a>
            <Link
              href="/gallery"
              className="font-[family-name:var(--font-montserrat)] text-sm uppercase tracking-widest text-white/80 hover:text-white transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Gallery
            </Link>
            <a
              href="#about"
              className="font-[family-name:var(--font-montserrat)] text-sm uppercase tracking-widest text-white/80 hover:text-white transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </a>
            <a
              href="#contact"
              className="font-[family-name:var(--font-montserrat)] text-sm uppercase tracking-widest text-white/80 hover:text-white transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </a>
            <button className="font-[family-name:var(--font-montserrat)] w-full px-8 py-3 bg-white text-black hover:bg-white/90 rounded-sm font-medium tracking-wider text-xs uppercase transition-all">
              Get Quote
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
