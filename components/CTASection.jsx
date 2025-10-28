"use client";

export default function CTASection() {
  return (
    <section className="fixed inset-0 w-full h-screen bg-black overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Diagonal Lines Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 50px, white 50px, white 51px)`,
        }}></div>
      </div>

      <div className="relative z-10 h-full flex items-center justify-center px-6 py-20">
        <div className="container mx-auto max-w-5xl">
          {/* Main CTA Card */}
          <div className="relative border-2 border-white/30 p-12 md:p-16 text-center">
            {/* Corner Brackets */}
            <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-white"></div>
            <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-white"></div>
            <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-white"></div>
            <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-white"></div>

            {/* Content */}
            <div className="relative">
              {/* Label */}
              <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.3em] uppercase text-white/60">
                Let's Get Started
              </span>

              {/* Heading */}
              <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl font-bold text-white mt-4 mb-6">
                Ready to Build Your Website?
              </h2>

              {/* Divider */}
              <div className="w-20 h-px bg-white mx-auto mb-8"></div>

              {/* Contact Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 max-w-3xl mx-auto">
                {/* Phone */}
                <a 
                  href="tel:+971XXXXXXXXX"
                  className="group relative border border-white/30 hover:border-white p-6 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative flex items-center justify-center gap-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <div className="text-left">
                      <div className="font-[family-name:var(--font-montserrat)] text-xs text-white/60 mb-1">
                        Call us at
                      </div>
                      <div className="font-[family-name:var(--font-playfair)] text-xl font-bold text-white">
                        +971 XXX XXX XXX
                      </div>
                    </div>
                  </div>
                </a>

                {/* Email */}
                <a 
                  href="mailto:info@ewbew.com"
                  className="group relative border border-white/30 hover:border-white p-6 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative flex items-center justify-center gap-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div className="text-left">
                      <div className="font-[family-name:var(--font-montserrat)] text-xs text-white/60 mb-1">
                        Email us
                      </div>
                      <div className="font-[family-name:var(--font-playfair)] text-xl font-bold text-white">
                        info@ewbew.com
                      </div>
                    </div>
                  </div>
                </a>
              </div>

              {/* CTA Button */}
              <button className="group relative px-12 py-5 border-2 border-white text-white font-[family-name:var(--font-montserrat)] text-sm font-medium tracking-wider uppercase overflow-hidden transition-all duration-500 hover:text-black">
                <span className="relative z-10">Request a Free Quote Today</span>
                <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </button>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/20">
                <div className="text-center">
                  <div className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-white mb-2">
                    24/7
                  </div>
                  <div className="font-[family-name:var(--font-montserrat)] text-xs text-white/60">
                    Available Support
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-white mb-2">
                    100%
                  </div>
                  <div className="font-[family-name:var(--font-montserrat)] text-xs text-white/60">
                    Custom Coded
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-white mb-2">
                    Free
                  </div>
                  <div className="font-[family-name:var(--font-montserrat)] text-xs text-white/60">
                    Consultation
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
