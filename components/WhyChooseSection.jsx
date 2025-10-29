"use client";

const features = [
  {
    id: 1,
    title: "UAE-Based Experienced Team",
    description: "Local expertise with global standards",
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
  },
  {
    id: 2,
    title: "100% Custom-Coded Solutions",
    description: "No generic templates - unique designs for your brand",
    icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
  },
  {
    id: 3,
    title: "Affordable & Transparent Pricing",
    description: "Clear quotes with no hidden costs",
    icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
  },
  {
    id: 4,
    title: "SEO & Mobile-Optimized Websites",
    description: "Built for search engines and all devices",
    icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
  },
  {
    id: 5,
    title: "Continuous Support & Maintenance",
    description: "Always here to keep your site running smoothly",
    icon: "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
  }
];

export default function WhyChooseSection() {
  return (
    <section className="fixed inset-0 w-full h-screen bg-black overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Content Container - Added top padding to avoid navbar */}
      <div className="relative z-10 h-full flex items-center justify-center px-6 pt-24 pb-12">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-10">
            <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.3em] uppercase text-white/60">
              Our Advantages
            </span>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-5xl font-bold text-white mt-3">
              Why Choose <span className="text-white">EWBEW</span>?
            </h2>
            <div className="w-20 h-px bg-white mx-auto mt-4"></div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={feature.id}
                className="relative group cursor-pointer overflow-hidden border border-white/20 hover:border-white transition-all duration-500"
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                {/* Hover Effect Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Animated Corner Lines */}
                <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative p-6 flex flex-col items-center text-center h-full min-h-[240px]">
                  {/* Icon */}
                  <div className="mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    <svg 
                      className="w-12 h-12 text-white stroke-2" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d={feature.icon} />
                    </svg>
                  </div>

                  {/* Title */}
                  <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-white mb-2 leading-tight">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="font-[family-name:var(--font-cormorant)] text-base text-white/80 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Number Badge */}
                  <div className="absolute bottom-3 right-3 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                    <span className="font-[family-name:var(--font-playfair)] text-5xl font-bold text-white">
                      {feature.id}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
