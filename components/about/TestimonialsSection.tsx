"use client";
import { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    quote: "Techomax delivered an enterprise-grade AI cloud platform for us in record time. Their architectural discipline and UI attention to detail match companies like Stripe and Vercel.",
    author: "Elena Rostova",
    role: "VP of Product",
    company: "Vanguard Tech Solutions"
  },
  {
    quote: "Working with Techomax was a revelation. Their senior engineers refactored our legacy monolithic platform into a ultra-fast microservice architecture with zero downtime.",
    author: "Marcus Patel",
    role: "Chief Technology Officer",
    company: "FinEdge International"
  },
  {
    quote: "The visual aesthetic, smooth animations, and solid backend code exceeded our board's highest expectations. Techomax is truly our go-to engineering partner.",
    author: "Sarah Jenkins",
    role: "Chief Operating Officer",
    company: "GreenRoute Logistics"
  }
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prevTestimonial = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="section-spacing px-6 lg:px-12 bg-white border-t border-[rgba(18,59,143,0.06)] font-sans">
      <div className="max-w-[1000px] mx-auto">
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="section-subtitle justify-center mb-4">Testimonials</div>
          <h2 className="section-title">What Our Clients Say</h2>
        </div>

        <div className="relative glass-card rounded-[32px] p-10 md:p-16 text-center">
          <Quote size={60} className="text-blue-600/10 mx-auto mb-8" />
          
          <div className="min-h-[160px] flex items-center justify-center">
            <p className="text-xl md:text-3xl text-slate-800 font-heading font-bold leading-relaxed mb-8">
              "{testimonials[current].quote}"
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold text-slate-800">{testimonials[current].author}</h4>
            <p className="text-slate-500 font-medium">{testimonials[current].role}, {testimonials[current].company}</p>
          </div>

          {/* Navigation */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-4 md:-mx-6">
             <button
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full bg-white shadow-md border border-[rgba(18,59,143,0.1)] flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-colors"
              >
                <ChevronLeft size={24} />
             </button>
             <button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full bg-white shadow-md border border-[rgba(18,59,143,0.1)] flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-colors"
              >
                <ChevronRight size={24} />
             </button>
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === current ? 'w-8 bg-blue-gradient' : 'w-2.5 bg-slate-800/20 hover:bg-slate-800/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
