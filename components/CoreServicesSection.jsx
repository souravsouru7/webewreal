"use client";

import ScrollStack, { ScrollStackItem } from './ScrollStack';

const coreServices = [
  {
    id: 1,
    title: "Custom Web Design & Development",
    description: "Professional websites tailored to your brand",
    icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    details: ["Brand-focused design", "Modern UI/UX", "Custom functionality", "Scalable architecture"]
  },
  {
    id: 2,
    title: "E-Commerce Development",
    description: "Online stores with secure payment integration",
    icon: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z",
    details: ["Secure payments", "Inventory management", "Shopping cart", "Order tracking"]
  },
  {
    id: 3,
    title: "Responsive Design",
    description: "Mobile-friendly websites for all devices",
    icon: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z",
    details: ["Mobile-first approach", "Cross-device compatibility", "Touch-optimized", "Fast performance"]
  },
  {
    id: 4,
    title: "SEO-Friendly Websites",
    description: "Optimized for higher Google ranking",
    icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
    details: ["On-page SEO", "Schema markup", "Speed optimization", "Content strategy"]
  },
  {
    id: 5,
    title: "Website Maintenance & Security",
    description: "Reliable updates and protection",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    details: ["Regular updates", "Security monitoring", "Backup solutions", "Performance optimization"]
  }
];

export default function CoreServicesSection({ scrollProgress }) {
  return (
    <section className="fixed inset-0 w-full h-screen bg-black overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 pt-16 pb-4 px-6 text-center bg-gradient-to-b from-black via-black/95 to-transparent">
        <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.3em] uppercase text-white/60">
          What We Offer
        </span>
        <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold text-white mt-2">
          Our Core Services
        </h2>
        <div className="w-16 h-px bg-white mx-auto mt-2"></div>
      </div>

      {/* ScrollStack Content */}
      <div className="relative z-10 h-full pt-28">
        <ScrollStack
          itemDistance={80}
          itemScale={0.04}
          itemStackDistance={25}
          stackPosition="20%"
          scaleEndPosition="10%"
          baseScale={0.92}
          rotationAmount={0}
          blurAmount={0}
          useWindowScroll={false}
        >
          {coreServices.map((service, index) => (
            <ScrollStackItem key={service.id}>
              <div className="mx-auto max-w-5xl px-6">
                <div className="relative group cursor-pointer overflow-hidden bg-black border-2 border-white/30 hover:border-white transition-all duration-500">
                  {/* Hover Effect Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Animated Corner Lines */}
                  <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative p-6 md:p-8">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
                      {/* Icon */}
                      <div className="flex-shrink-0 transform group-hover:scale-110 transition-transform duration-500">
                        <svg 
                          className="w-14 h-14 text-white stroke-2" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d={service.icon} />
                        </svg>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        {/* Title */}
                        <h3 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl font-bold text-white mb-2">
                          {service.title}
                        </h3>

                        {/* Description */}
                        <p className="font-[family-name:var(--font-cormorant)] text-base md:text-lg text-white/90 mb-3">
                          {service.description}
                        </p>

                        {/* Details Grid */}
                        <div className="grid grid-cols-2 gap-2">
                          {service.details.map((detail, idx) => (
                            <div key={idx} className="flex items-center space-x-1.5">
                              <div className="w-1 h-1 bg-white flex-shrink-0"></div>
                              <span className="font-[family-name:var(--font-montserrat)] text-xs text-white/80">
                                {detail}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Number Badge */}
                      <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                        <span className="font-[family-name:var(--font-playfair)] text-7xl font-bold text-white">
                          {index + 1}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
}
