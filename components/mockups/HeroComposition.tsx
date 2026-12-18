import React from 'react';
import BrowserMockup from './BrowserMockup';
import MobileMockup from './MobileMockup';
import Image from 'next/image';

interface HeroCompositionProps {
  heroVisual: {
    type: "browser" | "mobile" | "composition-dual-browser" | "composition-taniic" | "image";
    source: any;
  };
  altText: string;
}

export default function HeroComposition({ heroVisual, altText }: HeroCompositionProps) {
  if (!heroVisual) return null;

  switch (heroVisual.type) {
    case "browser":
      return (
        <div className="w-full max-w-5xl mx-auto mt-8 mb-16 relative z-20">
          <BrowserMockup imageSrc={heroVisual.source} altText={altText} className="w-full aspect-[16/10]" />
        </div>
      );
      
    case "mobile":
      return (
        <div className="w-full max-w-sm mx-auto mt-8 mb-16 relative z-20">
          <MobileMockup imageSrc={heroVisual.source} altText={altText} />
        </div>
      );
      
    case "composition-dual-browser":
      return (
        <div className="w-full max-w-6xl mx-auto mt-8 mb-16 relative z-20 h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px]">
          {/* Main Browser (Back) */}
          <div className="absolute top-0 left-0 w-3/4 md:w-2/3 h-4/5 z-10 opacity-90 transform -rotate-1 md:hover:rotate-0 transition-transform duration-500 origin-bottom-left">
            <BrowserMockup imageSrc={heroVisual.source.primary} altText={`${altText} Primary`} className="w-full h-full shadow-2xl" />
          </div>
          
          {/* Secondary Browser (Front) */}
          <div className="absolute bottom-0 right-0 w-3/4 md:w-2/3 h-4/5 z-20 transform rotate-2 md:hover:rotate-0 transition-transform duration-500 origin-bottom-right">
            <BrowserMockup imageSrc={heroVisual.source.secondary} altText={`${altText} Secondary`} className="w-full h-full shadow-2xl" />
          </div>
        </div>
      );
      
    case "composition-taniic":
      return (
        <div className="w-full max-w-6xl mx-auto mt-12 mb-20 relative z-20 h-[500px] sm:h-[600px] md:h-[700px] lg:h-[800px] flex items-end justify-center">
          {/* Desktop Admin (Background, Center) */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[90%] md:w-4/5 h-2/3 z-10 opacity-90">
             <BrowserMockup imageSrc={heroVisual.source.adminPanel} altText="Admin Panel" className="w-full h-full shadow-2xl" />
          </div>
          
          {/* Driver App (Left, Slightly behind customer app) */}
          <div className="absolute bottom-0 left-[10%] md:left-[20%] w-[35%] md:w-[25%] max-w-[280px] z-20 transform -rotate-6 md:-rotate-12 translate-y-12">
             <MobileMockup imageSrc={heroVisual.source.driverApp} altText="Driver App" className="shadow-2xl" />
          </div>

          {/* Customer App (Right, Foreground) */}
          <div className="absolute bottom-0 right-[10%] md:right-[20%] w-[40%] md:w-[28%] max-w-[320px] z-30 transform rotate-3 md:rotate-6 translate-y-8">
             <MobileMockup imageSrc={heroVisual.source.customerApp} altText="Customer App" className="shadow-2xl" />
          </div>
        </div>
      );
      
    case "image":
    default:
      return (
        <div className="w-full max-w-5xl mx-auto mt-8 mb-16 relative z-20 rounded-3xl overflow-hidden shadow-2xl border border-slate-100 bg-slate-50">
          <Image 
            src={heroVisual.source} 
            alt={altText} 
            width={1200}
            height={800}
            className="w-full h-auto object-cover"
            unoptimized={typeof heroVisual.source === 'string' && heroVisual.source.startsWith("http")}
          />
        </div>
      );
  }
}
