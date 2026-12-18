import React from 'react';
import Image from 'next/image';

interface BrowserMockupProps {
  imageSrc: string;
  altText: string;
  className?: string;
}

export default function BrowserMockup({ imageSrc, altText, className = "" }: BrowserMockupProps) {
  return (
    <div className={`rounded-xl overflow-hidden shadow-2xl border border-slate-200/60 bg-white flex flex-col ${className}`}>
      {/* Browser Chrome / Header */}
      <div className="bg-slate-100 border-b border-slate-200 px-4 py-3 flex items-center gap-4 shrink-0">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-amber-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>
        <div className="bg-white/60 rounded-md h-6 w-full max-w-md mx-auto flex items-center px-3 border border-slate-200/50">
          <div className="w-full h-2 rounded bg-slate-200 max-w-[120px]"></div>
        </div>
      </div>
      
      {/* Browser Content */}
      <div className="relative w-full h-full bg-slate-50 flex-grow">
        {/* Fallback pattern if image is missing */}
        <div className="absolute inset-0 bg-slate-100 flex items-center justify-center -z-10">
          <span className="text-slate-400 text-sm font-medium">Image Placeholder</span>
        </div>
        <Image 
          src={imageSrc} 
          alt={altText} 
          width={1200}
          height={800}
          className="w-full h-full object-cover object-top"
          unoptimized={imageSrc.startsWith("http")} // If it's a real external URL or missing
        />
      </div>
    </div>
  );
}
