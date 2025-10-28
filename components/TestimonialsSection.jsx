"use client";

import { useState, useEffect } from 'react';

const testimonials = [
  {
    id: 1,
    quote: "EWBEW designed our company website perfectly. It's fast, responsive, and easy to update.",
    client: "Ahmed Al-Mansoori",
    position: "CEO",
    company: "Dubai Tech Solutions",
    location: "Dubai, UAE",
    rating: 5
  },
  {
    id: 2,
    quote: "Professional team, great support, and affordable pricing. Highly recommend EWBEW.",
    client: "Sarah Johnson",
    position: "Marketing Director",
    company: "Abu Dhabi Ventures",
    location: "Abu Dhabi, UAE",
    rating: 5
  },
  {
    id: 3,
    quote: "Our e-commerce sales doubled after EWBEW redesigned our website. Exceptional work!",
    client: "Mohammed Hassan",
    position: "Founder",
    company: "UAE Online Store",
    location: "Sharjah, UAE",
    rating: 5
  }
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="fixed inset-0 w-full h-screen bg-black overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-10 h-full flex items-center justify-center px-6 py-16">
        <div className="container mx-auto max-w-5xl">
          {/* Header */}
          <div className="text-center mb-10">
            <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.3em] uppercase text-white/60">
              What Our Clients Say
            </span>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold text-white mt-3">
              Testimonials
            </h2>
            <div className="w-20 h-px bg-white mx-auto mt-4"></div>
          </div>

          {/* Main Testimonial Display */}
          <div className="relative">
            {/* Large Quote Icon */}
            <div className="absolute -top-8 left-0 opacity-10">
              <svg className="w-24 h-24 text-white" fill="currentColor" viewBox="0 0 32 32">
                <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14h-6c0-2.2 1.8-4 4-4V8zm16 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-2.2 1.8-4 4-4V8z"/>
              </svg>
            </div>

            {/* Testimonial Card */}
            <div className="relative border-2 border-white/30 p-8 md:p-10">
              {/* Corner Brackets */}
              <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-white"></div>
              <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-white"></div>

              {/* Testimonial Content */}
              <div className="relative">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={testimonial.id}
                    className={`transition-all duration-700 ${
                      activeIndex === index 
                        ? 'opacity-100 translate-y-0' 
                        : 'opacity-0 absolute inset-0 translate-y-4 pointer-events-none'
                    }`}
                  >
                    {/* Quote */}
                    <blockquote className="font-[family-name:var(--font-cormorant)] text-xl md:text-2xl text-white leading-relaxed mb-6 text-center">
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>

                    {/* Rating */}
                    <div className="flex justify-center gap-1.5 mb-5">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <svg 
                          key={i}
                          className="w-5 h-5 text-white" 
                          fill="currentColor" 
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    {/* Client Info */}
                    <div className="text-center">
                      <div className="font-[family-name:var(--font-playfair)] text-xl font-bold text-white mb-1">
                        {testimonial.client}
                      </div>
                      <div className="font-[family-name:var(--font-montserrat)] text-sm text-white/60">
                        {testimonial.position} at {testimonial.company}
                      </div>
                      <div className="font-[family-name:var(--font-montserrat)] text-xs text-white/40 mt-1">
                        {testimonial.location}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-2.5 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`transition-all duration-300 ${
                    activeIndex === index 
                      ? 'w-10 h-2.5 bg-white' 
                      : 'w-2.5 h-2.5 bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Arrow Navigation */}
            <div className="flex justify-center gap-3 mt-5">
              <button
                onClick={() => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="group border border-white/30 hover:border-white p-2.5 transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <svg className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => setActiveIndex((prev) => (prev + 1) % testimonials.length)}
                className="group border border-white/30 hover:border-white p-2.5 transition-all duration-300"
                aria-label="Next testimonial"
              >
                <svg className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Bottom Stats */}
          <div className="grid grid-cols-3 gap-4 mt-10 max-w-2xl mx-auto">
            <div className="text-center border border-white/20 p-4 hover:border-white transition-colors duration-300">
              <div className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-white mb-1.5">
                100+
              </div>
              <div className="font-[family-name:var(--font-montserrat)] text-xs text-white/60">
                Happy Clients
              </div>
            </div>
            <div className="text-center border border-white/20 p-4 hover:border-white transition-colors duration-300">
              <div className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-white mb-1.5">
                5.0
              </div>
              <div className="font-[family-name:var(--font-montserrat)] text-xs text-white/60">
                Average Rating
              </div>
            </div>
            <div className="text-center border border-white/20 p-4 hover:border-white transition-colors duration-300">
              <div className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-white mb-1.5">
                98%
              </div>
              <div className="font-[family-name:var(--font-montserrat)] text-xs text-white/60">
                Client Satisfaction
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
