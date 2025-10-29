"use client";

import { useState } from 'react';

const faqs = [
  {
    id: 1,
    question: "How much does it cost to design a website in UAE?",
    answer: "Prices depend on project size. A simple website can start affordably, while advanced e-commerce projects cost more. We provide customized packages tailored to your specific needs and budget."
  },
  {
    id: 2,
    question: "Do you design SEO-friendly websites?",
    answer: "Yes. Every website we build is optimized for SEO to help rank higher on Google. We implement best practices including meta tags, clean code, fast loading speeds, and mobile optimization."
  },
  {
    id: 3,
    question: "Can I update the website myself?",
    answer: "Absolutely. Our websites are user-friendly, so clients can easily edit content without technical knowledge. We provide training and documentation to help you manage your website independently."
  },
  {
    id: 4,
    question: "How long does it take to build a website?",
    answer: "A simple site can be completed in 1–2 weeks, while complex websites may take 4–6 weeks. The timeline depends on project complexity, features required, and content availability."
  },
  {
    id: 5,
    question: "Do you offer support after launch?",
    answer: "Yes, we provide maintenance, updates, and long-term support. Our team is always available to help with any issues, updates, or enhancements you need after your website goes live."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="fixed inset-0 w-full h-screen bg-black overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-10 h-full flex items-center justify-center px-6 pt-20 pb-8 overflow-y-auto">
        <div className="container mx-auto max-w-4xl my-auto">
          {/* Header */}
          <div className="text-center mb-6">
            <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.3em] uppercase text-white/60">
              Got Questions?
            </span>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold text-white mt-2">
              Frequently Asked Questions
            </h2>
            <div className="w-20 h-px bg-white mx-auto mt-3"></div>
            <p className="font-[family-name:var(--font-cormorant)] text-base text-white/80 mt-3 max-w-2xl mx-auto">
              Find answers to common questions about our web design services in the UAE
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-2.5">
            {faqs.map((faq, index) => (
              <div
                key={faq.id}
                className={`relative border transition-all duration-500 ${
                  openIndex === index 
                    ? 'border-white bg-white/5' 
                    : 'border-white/20 hover:border-white/50'
                }`}
              >
                {/* Question Button */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-4 md:p-5 flex items-center justify-between gap-3 group"
                >
                  {/* Number Badge */}
                  <div className={`flex-shrink-0 w-9 h-9 border flex items-center justify-center transition-all duration-500 ${
                    openIndex === index 
                      ? 'border-white bg-white text-black' 
                      : 'border-white/30 text-white group-hover:border-white'
                  }`}>
                    <span className="font-[family-name:var(--font-playfair)] text-base font-bold">
                      {faq.id}
                    </span>
                  </div>

                  {/* Question Text */}
                  <div className="flex-1">
                    <h3 className={`font-[family-name:var(--font-playfair)] text-base md:text-lg font-bold transition-colors duration-300 ${
                      openIndex === index ? 'text-white' : 'text-white/90 group-hover:text-white'
                    }`}>
                      {faq.question}
                    </h3>
                  </div>

                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <svg
                      className={`w-5 h-5 text-white transition-transform duration-500 ${
                        openIndex === index ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                {/* Answer */}
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    openIndex === index ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-4 md:px-5 pb-4 md:pb-5 pt-0">
                    <div className="pl-12">
                      <div className="w-full h-px bg-white/20 mb-3"></div>
                      <p className="font-[family-name:var(--font-cormorant)] text-sm text-white/80 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Active Indicator */}
                {openIndex === index && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-white"></div>
                )}
              </div>
            ))}
          </div>

          {/* Still Have Questions CTA */}
          <div className="mt-6 text-center border border-white/20 p-5 hover:border-white transition-colors duration-300">
            <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-white mb-1.5">
              Still Have Questions?
            </h3>
            <p className="font-[family-name:var(--font-cormorant)] text-sm text-white/80 mb-4">
              Our team is here to help. Get in touch for personalized answers.
            </p>
            <button className="group relative px-6 py-2.5 border-2 border-white text-white font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-wider uppercase overflow-hidden transition-all duration-500 hover:text-black">
              <span className="relative z-10">Contact Us</span>
              <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
