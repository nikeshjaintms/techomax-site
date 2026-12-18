import React from 'react';
import Image from 'next/image';

interface MobileMockupProps {
  imageSrc: string;
  altText: string;
  className?: string;
}

export default function MobileMockup({ imageSrc, altText, className = "" }: MobileMockupProps) {
  return (
    <div className={`relative mx-auto border-gray-900 bg-gray-900 border-[14px] rounded-[2.5rem] shadow-2xl overflow-hidden max-w-[320px] aspect-[9/19.5] ${className}`}>
      {/* Notch / Dynamic Island */}
      <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-20">
        <div className="w-24 h-6 bg-gray-900 rounded-b-xl"></div>
      </div>
      
      {/* Screen Content */}
      <div className="relative w-full h-full bg-slate-50 flex items-center justify-center overflow-hidden">
        <span className="text-slate-400 text-sm font-medium absolute z-0">Image Placeholder</span>
        <Image 
          src={imageSrc} 
          alt={altText} 
          width={400}
          height={850}
          className="w-full h-full object-cover z-10 relative"
          unoptimized={imageSrc.startsWith("http")}
        />
      </div>
    </div>
  );
}
