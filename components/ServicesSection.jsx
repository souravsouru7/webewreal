"use client";

import { useState } from 'react';

const services = [
  {
    id: 1,
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure, migration services, and optimization for AWS, Azure, and Google Cloud platforms.",
    features: ["Cloud Migration", "Infrastructure Setup", "Cost Optimization", "24/7 Monitoring"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=3840&h=2160"
  },
  {
    id: 2,
    title: "Cybersecurity",
    description: "Advanced threat protection, security audits, and comprehensive solutions to safeguard your business.",
    features: ["Threat Detection", "Security Audits", "Data Protection", "Compliance Management"],
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=3840&h=2160"
  },
  {
    id: 3,
    title: "IT Consulting",
    description: "Strategic technology planning and implementation to drive business growth and digital excellence.",
    features: ["Strategic Planning", "Tech Assessment", "System Integration", "Process Optimization"],
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=3840&h=2160"
  },
  {
    id: 4,
    title: "Digital Transformation",
    description: "Modernize your business with cutting-edge technology, automation, and innovative digital solutions.",
    features: ["Process Automation", "Legacy Modernization", "AI Integration", "Innovation Strategy"],
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=3840&h=2160"
  }
];

export default function ServicesSection({ scrollProgress }) {
  const [activeService, setActiveService] = useState(0);

  return (
    <section id="services" className="fixed inset-0 w-full h-screen bg-black overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        {services.map((service, index) => (
          <div
            key={service.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              activeService === index ? 'opacity-20' : 'opacity-0'
            }`}
            style={{
              transform: `scale(${1 + scrollProgress * 0.1})`
            }}
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover grayscale"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className="pt-32 pb-12 px-6 text-center">
          <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.3em] uppercase text-white/60">
            Our Expertise
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-5xl md:text-6xl font-bold text-white mt-4">
            Services & Solutions
          </h2>
          <div className="w-20 h-px bg-white mx-auto mt-6"></div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              {/* Service Details */}
              <div className="text-white space-y-6">
                <div className="overflow-hidden">
                  <h3 
                    key={`title-${activeService}`}
                    className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold animate-fadeInUp"
                  >
                    {services[activeService].title}
                  </h3>
                </div>
                
                <div className="overflow-hidden">
                  <p 
                    key={`desc-${activeService}`}
                    className="font-[family-name:var(--font-cormorant)] text-xl md:text-2xl text-white/90 leading-relaxed animate-fadeInUp animation-delay-100"
                  >
                    {services[activeService].description}
                  </p>
                </div>

                <div 
                  key={`features-${activeService}`}
                  className="grid grid-cols-2 gap-4 pt-4 animate-fadeInUp animation-delay-200"
                >
                  {services[activeService].features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-white"></div>
                      <span className="font-[family-name:var(--font-montserrat)] text-sm text-white/80">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <div 
                  key={`btn-${activeService}`}
                  className="pt-6 animate-fadeInUp animation-delay-300"
                >
                  <button className="font-[family-name:var(--font-montserrat)] px-10 py-4 bg-white text-black hover:bg-white/90 rounded-sm font-medium tracking-wider text-sm uppercase transition-all">
                    Learn More
                  </button>
                </div>
              </div>

              {/* Service Navigation */}
              <div className="space-y-4">
                {services.map((service, index) => (
                  <button
                    key={service.id}
                    onClick={() => setActiveService(index)}
                    className={`w-full text-left p-6 border transition-all duration-500 group ${
                      activeService === index
                        ? 'border-white bg-white/5 backdrop-blur-sm'
                        : 'border-white/20 hover:border-white/40 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-white mb-2">
                          {service.title}
                        </h4>
                        <p className={`font-[family-name:var(--font-montserrat)] text-sm transition-all duration-500 ${
                          activeService === index 
                            ? 'text-white/80 max-h-20' 
                            : 'text-white/50 max-h-0 overflow-hidden'
                        }`}>
                          {service.description.substring(0, 60)}...
                        </p>
                      </div>
                      <div className={`transform transition-transform duration-500 ${
                        activeService === index ? 'rotate-90' : ''
                      }`}>
                        <svg 
                          className="w-6 h-6 text-white" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth={2} 
                            d="M9 5l7 7-7 7" 
                          />
                        </svg>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="pb-12 px-6">
          <div className="flex justify-center space-x-3">
            {services.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveService(index)}
                className={`h-1 rounded-full transition-all duration-500 ${
                  activeService === index 
                    ? 'w-12 bg-white' 
                    : 'w-8 bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
