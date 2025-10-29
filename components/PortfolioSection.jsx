"use client";

import { useState } from 'react';

const portfolioItems = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Dubai",
    description: "Modern online store with seamless checkout experience",
    metrics: { visits: "50K+", conversion: "12%", growth: "200%" },
    image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800&h=600&fit=crop"
  },
  {
    id: 2,
    title: "Corporate Website",
    category: "Abu Dhabi",
    description: "Professional corporate presence with lead generation",
    metrics: { visits: "30K+", conversion: "18%", growth: "150%" },
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop"
  },
  {
    id: 3,
    title: "Real Estate Portal",
    category: "UAE",
    description: "Property listings with advanced search functionality",
    metrics: { visits: "80K+", conversion: "15%", growth: "300%" },
    image: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=800&h=600&fit=crop"
  },
  {
    id: 4,
    title: "Restaurant Chain",
    category: "Dubai",
    description: "Online ordering system with table reservations",
    metrics: { visits: "40K+", conversion: "22%", growth: "180%" },
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop"
  }
];

export default function PortfolioSection() {
  const [activeItem, setActiveItem] = useState(0);

  return (
    <section className="fixed inset-0 w-full h-screen bg-black overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-10 h-full flex flex-col px-6 pt-20 pb-8">
        {/* Header */}
        <div className="text-center mb-6">
          <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.3em] uppercase text-white/60">
            Our Success Stories
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold text-white mt-2">
            Portfolio / Showcase
          </h2>
          <div className="w-20 h-px bg-white mx-auto mt-3"></div>
          <p className="font-[family-name:var(--font-cormorant)] text-base text-white/80 mt-3 max-w-3xl mx-auto">
            We have helped businesses across Dubai, Abu Dhabi, and the UAE grow online with websites that deliver results
          </p>
        </div>

        {/* Main Content - Split Layout */}
        <div className="flex-1 flex items-center overflow-hidden">
          <div className="container mx-auto max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
              
              {/* Left Side - Large Featured Image */}
              <div className="relative group">
                <div className="relative overflow-hidden border-2 border-white/30 aspect-[4/3]">
                  {/* Image */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover:scale-110"
                    style={{ 
                      backgroundImage: `url(${portfolioItems[activeItem].image})`,
                      filter: 'grayscale(100%) contrast(120%)'
                    }}
                  ></div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-widest uppercase px-3 py-1.5 border border-white text-white bg-black/50 backdrop-blur-sm">
                      {portfolioItems[activeItem].category}
                    </span>
                  </div>

                  {/* Bottom Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-white mb-1.5">
                      {portfolioItems[activeItem].title}
                    </h3>
                    <p className="font-[family-name:var(--font-cormorant)] text-sm text-white/90">
                      {portfolioItems[activeItem].description}
                    </p>
                  </div>

                  {/* Corner Brackets */}
                  <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-white"></div>
                  <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-white"></div>
                </div>

                {/* Metrics Bar */}
                <div className="grid grid-cols-3 gap-2 mt-3">
                  <div className="border border-white/20 p-2.5 text-center hover:border-white transition-colors duration-300">
                    <div className="font-[family-name:var(--font-playfair)] text-xl font-bold text-white">
                      {portfolioItems[activeItem].metrics.visits}
                    </div>
                    <div className="font-[family-name:var(--font-montserrat)] text-xs text-white/60 mt-0.5">
                      Monthly Visits
                    </div>
                  </div>
                  <div className="border border-white/20 p-2.5 text-center hover:border-white transition-colors duration-300">
                    <div className="font-[family-name:var(--font-playfair)] text-xl font-bold text-white">
                      {portfolioItems[activeItem].metrics.conversion}
                    </div>
                    <div className="font-[family-name:var(--font-montserrat)] text-xs text-white/60 mt-0.5">
                      Conversion Rate
                    </div>
                  </div>
                  <div className="border border-white/20 p-2.5 text-center hover:border-white transition-colors duration-300">
                    <div className="font-[family-name:var(--font-playfair)] text-xl font-bold text-white">
                      {portfolioItems[activeItem].metrics.growth}
                    </div>
                    <div className="font-[family-name:var(--font-montserrat)] text-xs text-white/60 mt-0.5">
                      Growth Rate
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side - Project Grid */}
              <div className="space-y-2.5">
                {portfolioItems.map((item, index) => (
                  <div
                    key={item.id}
                    onClick={() => setActiveItem(index)}
                    className={`relative cursor-pointer overflow-hidden border transition-all duration-500 ${
                      activeItem === index 
                        ? 'border-white bg-white/5' 
                        : 'border-white/20 hover:border-white/50'
                    }`}
                  >
                    <div className="flex items-center gap-3 p-3">
                      {/* Thumbnail */}
                      <div className="flex-shrink-0 w-16 h-16 border border-white/30 overflow-hidden">
                        <div 
                          className="w-full h-full bg-cover bg-center transition-transform duration-500 hover:scale-110"
                          style={{ 
                            backgroundImage: `url(${item.image})`,
                            filter: 'grayscale(100%)'
                          }}
                        ></div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-widest uppercase text-white/60">
                            {item.category}
                          </span>
                          {activeItem === index && (
                            <div className="w-8 h-px bg-white"></div>
                          )}
                        </div>
                        <h4 className="font-[family-name:var(--font-playfair)] text-base font-bold text-white mb-0.5 truncate">
                          {item.title}
                        </h4>
                        <p className="font-[family-name:var(--font-cormorant)] text-sm text-white/70 line-clamp-1">
                          {item.description}
                        </p>
                      </div>

                      {/* Number */}
                      <div className="flex-shrink-0 opacity-20">
                        <span className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-white">
                          {item.id}
                        </span>
                      </div>
                    </div>

                    {/* Active Indicator */}
                    {activeItem === index && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-white"></div>
                    )}
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
