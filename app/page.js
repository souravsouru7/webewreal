"use client";

import { useState, useEffect, useRef } from "react";
import CardSwap, { Card } from "@/components/CardSwap";
import Navbar from "@/components/Navbar";
import AnimatedBackground from "@/components/AnimatedBackground";
import ServicesSection from "@/components/ServicesSection";
import CoreServicesSection from "@/components/CoreServicesSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import PortfolioSection from "@/components/PortfolioSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [targetProgress, setTargetProgress] = useState(0);
  const [currentSection, setCurrentSection] = useState(0);
  const containerRef = useRef(null);
  const isScrolling = useRef(false);

  // Smooth scrolling animation
  useEffect(() => {
    let animationFrame;
    
    const animate = () => {
      setScrollProgress(prev => {
        const diff = targetProgress - prev;
        // Smoother easing - moves 8% of the distance each frame (slower = smoother)
        if (Math.abs(diff) < 0.001) {
          return targetProgress;
        }
        return prev + diff * 0.08;
      });
      
      animationFrame = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => cancelAnimationFrame(animationFrame);
  }, [targetProgress]);

  useEffect(() => {
    const handleScroll = (e) => {
      e.preventDefault();
      
      // Prevent multiple scrolls while animating
      if (isScrolling.current) return;
      
      const delta = e.deltaY;
      
      // Detect scroll direction using setCurrentSection callback to access latest state
      if (delta > 0) {
        // Scroll down to next section
        setCurrentSection(prev => {
          if (prev < 8) {
            isScrolling.current = true;
            setTargetProgress(Math.min(8, prev + 1));
            setTimeout(() => { isScrolling.current = false; }, 1200);
            return prev + 1;
          }
          return prev;
        });
      } else if (delta < 0) {
        // Scroll up to previous section
        setCurrentSection(prev => {
          if (prev > 0) {
            isScrolling.current = true;
            setTargetProgress(Math.max(0, prev - 1));
            setTimeout(() => { isScrolling.current = false; }, 1200);
            return prev - 1;
          }
          return prev;
        });
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        setCurrentSection(prev => {
          if (prev < 8) {
            setTargetProgress(prev + 1);
            return prev + 1;
          }
          return prev;
        });
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        setCurrentSection(prev => {
          if (prev > 0) {
            setTargetProgress(prev - 1);
            return prev - 1;
          }
          return prev;
        });
      } else if (e.key === 'Home') {
        e.preventDefault();
        setCurrentSection(0);
        setTargetProgress(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        setCurrentSection(8);
        setTargetProgress(8);
      }
    };

    const handleTouch = (() => {
      let touchStart = 0;
      return {
        start: (e) => {
          touchStart = e.touches[0].clientY;
        },
        move: (e) => {
          const touchCurrent = e.touches[0].clientY;
          const diff = touchStart - touchCurrent;
          
          setTargetProgress(prev => {
            const newProgress = prev + diff * 0.002;
            return Math.max(0, Math.min(1, newProgress));
          });
          
          touchStart = touchCurrent;
        }
      };
    })();

    const container = containerRef.current;
    container.addEventListener('wheel', handleScroll, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    container.addEventListener('touchstart', handleTouch.start, { passive: true });
    container.addEventListener('touchmove', handleTouch.move, { passive: true });

    return () => {
      container.removeEventListener('wheel', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
      container.removeEventListener('touchstart', handleTouch.start);
      container.removeEventListener('touchmove', handleTouch.move);
    };
  }, []); // Empty dependency array is correct now

  return (
    <div ref={containerRef} className="fixed inset-0 w-full h-screen bg-black overflow-hidden">
      <AnimatedBackground />
      <Navbar />
      {/* Hero Section */}
      <section 
        className="fixed inset-0 w-full h-screen transition-all duration-1000 ease-out"
        style={{
          opacity: Math.max(0, 1 - scrollProgress),
          transform: `translateY(${-scrollProgress * 50}px)`,
          pointerEvents: scrollProgress > 0.5 ? 'none' : 'auto'
        }}
      >
        <div className="flex min-h-screen items-center justify-center px-4 py-20 relative overflow-hidden">
          <div className="container mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left side - Text content */}
              <div className="text-white space-y-8 z-10">
                <div className="inline-block mb-4">
                  <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.3em] uppercase text-white/80 border border-white/20 px-6 py-2.5 rounded-sm">
                    Premium IT Solutions
                  </span>
                </div>
                <h1 className="font-[family-name:var(--font-playfair)] text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight">
                  Welcome to
                  <span className="block text-white mt-2">
                    EWBEW
                  </span>
                </h1>
                <div className="w-20 h-px bg-white my-8"></div>
                <p className="font-[family-name:var(--font-cormorant)] text-2xl md:text-3xl text-white/90 max-w-2xl leading-relaxed font-light">
                  Your trusted IT service partner delivering innovative technology solutions, 
                  cloud infrastructure, cybersecurity, and digital transformation services.
                </p>
                <div className="flex gap-6 pt-8">
                  <button className="font-[family-name:var(--font-montserrat)] px-10 py-4 bg-white text-black hover:bg-white/90 rounded-sm font-medium tracking-wider text-sm uppercase transition-all">
                    Get Started
                  </button>
                  <button className="font-[family-name:var(--font-montserrat)] px-10 py-4 border border-white/30 hover:border-white hover:bg-white/5 rounded-sm font-medium tracking-wider text-sm uppercase transition-all">
                    Our Services
                  </button>
                </div>
              </div>

              {/* Right side - CardSwap Component */}
              <div className="flex justify-center items-center">
                <CardSwap
                  width={400}
                  height={500}
                  cardDistance={40}
                  verticalDistance={50}
                  delay={4000}
                  pauseOnHover={true}
                  skewAmount={4}
                  easing="elastic"
                  onCardClick={(index) => console.log(`Card ${index} clicked`)}
                >
                  <Card className="bg-black border-2 border-white overflow-hidden relative group">
                    <img 
                      src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=3840&h=2160" 
                      alt="Cloud Computing" 
                      className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500 grayscale"
                    />
                    <div className="relative z-10 text-white p-10 flex flex-col justify-end h-full">
                      <h3 className="font-[family-name:var(--font-playfair)] text-4xl font-bold mb-3 tracking-tight">Cloud Solutions</h3>
                      <div className="w-12 h-px bg-white mb-4"></div>
                      <p className="font-[family-name:var(--font-cormorant)] text-xl font-light text-white/90">Scalable cloud infrastructure & migration services</p>
                    </div>
                  </Card>
                  <Card className="bg-black border-2 border-white overflow-hidden relative group">
                    <img 
                      src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=3840&h=2160" 
                      alt="Cybersecurity" 
                      className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500 grayscale"
                    />
                    <div className="relative z-10 text-white p-10 flex flex-col justify-end h-full">
                      <h3 className="font-[family-name:var(--font-playfair)] text-4xl font-bold mb-3 tracking-tight">Cybersecurity</h3>
                      <div className="w-12 h-px bg-white mb-4"></div>
                      <p className="font-[family-name:var(--font-cormorant)] text-xl font-light text-white/90">Advanced threat protection & security solutions</p>
                    </div>
                  </Card>
                  <Card className="bg-black border-2 border-white overflow-hidden relative group">
                    <img 
                      src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=3840&h=2160" 
                      alt="IT Consulting" 
                      className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500 grayscale"
                    />
                    <div className="relative z-10 text-white p-10 flex flex-col justify-end h-full">
                      <h3 className="font-[family-name:var(--font-playfair)] text-4xl font-bold mb-3 tracking-tight">IT Consulting</h3>
                      <div className="w-12 h-px bg-white mb-4"></div>
                      <p className="font-[family-name:var(--font-cormorant)] text-xl font-light text-white/90">Strategic technology planning & implementation</p>
                    </div>
                  </Card>
                  <Card className="bg-black border-2 border-white overflow-hidden relative group">
                    <img 
                      src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=3840&h=2160" 
                      alt="Digital Transformation" 
                      className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500 grayscale"
                    />
                    <div className="relative z-10 text-white p-10 flex flex-col justify-end h-full">
                      <h3 className="font-[family-name:var(--font-playfair)] text-4xl font-bold mb-3 tracking-tight">Digital Transformation</h3>
                      <div className="w-12 h-px bg-white mb-4"></div>
                      <p className="font-[family-name:var(--font-cormorant)] text-xl font-light text-white/90">Modernize your business with cutting-edge tech</p>
                    </div>
                  </Card>
                </CardSwap>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <div 
        className="fixed inset-0 w-full h-screen transition-all duration-1000 ease-out"
        style={{
          opacity: scrollProgress >= 1 ? Math.max(0, 1 - (scrollProgress - 1)) : scrollProgress,
          transform: `translateY(${scrollProgress < 1 ? (1 - scrollProgress) * 100 : -(scrollProgress - 1) * 50}px)`,
          pointerEvents: scrollProgress < 0.5 || scrollProgress > 1.5 ? 'none' : 'auto'
        }}
      >
        <ServicesSection scrollProgress={scrollProgress} />
      </div>

      {/* Core Services Section */}
      <div 
        className="fixed inset-0 w-full h-screen transition-all duration-1000 ease-out"
        style={{
          opacity: scrollProgress >= 2 ? Math.max(0, 1 - (scrollProgress - 2)) : Math.max(0, scrollProgress - 1),
          transform: `translateY(${scrollProgress < 2 ? Math.max(0, (2 - scrollProgress) * 100) : -(scrollProgress - 2) * 50}px)`,
          pointerEvents: scrollProgress < 1.5 || scrollProgress > 2.5 ? 'none' : 'auto'
        }}
      >
        <CoreServicesSection scrollProgress={scrollProgress} />
      </div>

      {/* Why Choose Section */}
      <div 
        className="fixed inset-0 w-full h-screen transition-all duration-1000 ease-out"
        style={{
          opacity: scrollProgress >= 3 ? Math.max(0, 1 - (scrollProgress - 3)) : Math.max(0, scrollProgress - 2),
          transform: `translateY(${scrollProgress < 3 ? Math.max(0, (3 - scrollProgress) * 100) : -(scrollProgress - 3) * 50}px)`,
          pointerEvents: scrollProgress < 2.5 || scrollProgress > 3.5 ? 'none' : 'auto'
        }}
      >
        <WhyChooseSection />
      </div>

      {/* Portfolio Section */}
      <div 
        className="fixed inset-0 w-full h-screen transition-all duration-1000 ease-out"
        style={{
          opacity: scrollProgress >= 4 ? Math.max(0, 1 - (scrollProgress - 4)) : Math.max(0, scrollProgress - 3),
          transform: `translateY(${scrollProgress < 4 ? Math.max(0, (4 - scrollProgress) * 100) : -(scrollProgress - 4) * 50}px)`,
          pointerEvents: scrollProgress < 3.5 || scrollProgress > 4.5 ? 'none' : 'auto'
        }}
      >
        <PortfolioSection />
      </div>

      {/* Testimonials Section */}
      <div 
        className="fixed inset-0 w-full h-screen transition-all duration-1000 ease-out"
        style={{
          opacity: scrollProgress >= 5 ? Math.max(0, 1 - (scrollProgress - 5)) : Math.max(0, scrollProgress - 4),
          transform: `translateY(${scrollProgress < 5 ? Math.max(0, (5 - scrollProgress) * 100) : -(scrollProgress - 5) * 50}px)`,
          pointerEvents: scrollProgress < 4.5 || scrollProgress > 5.5 ? 'none' : 'auto'
        }}
      >
        <TestimonialsSection />
      </div>

      {/* FAQ Section */}
      <div 
        className="fixed inset-0 w-full h-screen transition-all duration-1000 ease-out"
        style={{
          opacity: scrollProgress >= 6 ? Math.max(0, 1 - (scrollProgress - 6)) : Math.max(0, scrollProgress - 5),
          transform: `translateY(${scrollProgress < 6 ? Math.max(0, (6 - scrollProgress) * 100) : -(scrollProgress - 6) * 50}px)`,
          pointerEvents: scrollProgress < 5.5 || scrollProgress > 6.5 ? 'none' : 'auto'
        }}
      >
        <FAQSection />
      </div>

      {/* CTA Section */}
      <div 
        className="fixed inset-0 w-full h-screen transition-all duration-1000 ease-out"
        style={{
          opacity: scrollProgress >= 7 ? Math.max(0, 1 - (scrollProgress - 7)) : Math.max(0, scrollProgress - 6),
          transform: `translateY(${scrollProgress < 7 ? Math.max(0, (7 - scrollProgress) * 100) : -(scrollProgress - 7) * 50}px)`,
          pointerEvents: scrollProgress < 6.5 || scrollProgress > 7.5 ? 'none' : 'auto'
        }}
      >
        <CTASection />
      </div>

      {/* Footer */}
      <div 
        className="fixed inset-0 w-full h-screen transition-all duration-1000 ease-out"
        style={{
          opacity: Math.max(0, scrollProgress - 7),
          transform: `translateY(${Math.max(0, (8 - scrollProgress) * 100)}px)`,
          pointerEvents: scrollProgress < 7.5 ? 'none' : 'auto'
        }}
      >
        <Footer />
      </div>

      {/* Scroll Indicator */}
      {scrollProgress < 7.9 && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 flex flex-col items-center space-y-2 animate-bounce">
          <span className="font-[family-name:var(--font-montserrat)] text-xs text-white/60 tracking-widest uppercase">
            Scroll
          </span>
          <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      )}

      {/* Progress Bar */}
      <div className="fixed bottom-0 left-0 right-0 h-1 bg-white/10 z-50">
        <div 
          className="h-full bg-white transition-all duration-300"
          style={{ width: `${(scrollProgress / 8) * 100}%` }}
        />
      </div>
    </div>
  );
}
