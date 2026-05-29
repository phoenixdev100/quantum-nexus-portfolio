// Gallery.jsx - Masonry array of visual art and UI works
import React from 'react';
import { Image } from 'lucide-react';
import { galleryData } from '../data/portfolioData';
import { playSound } from '../components/SoundManager';

export default function Gallery() {
  return (
    <section 
      id="gallery" 
      className="relative py-24 bg-black/20 z-10 border-t border-slate-900/50"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-left max-w-3xl">
          <div className="font-mono text-xs text-pink-500 tracking-widest uppercase mb-2">
            /10 // VISUAL ARRAY
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black text-white uppercase tracking-tight">
            Design &amp; <span className="text-cyan-400">Renders</span>
          </h2>
          <div className="h-0.5 w-16 bg-pink-500 mt-4" />
        </div>

        {/* Masonry-like grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {galleryData.map((item, idx) => (
            <div
              key={idx}
              onMouseEnter={playSound.hover}
              className="glass-panel rounded-xl overflow-hidden border border-cyan-500/5 hover:border-cyan-500/20 group relative aspect-[4/3] cursor-pointer shadow-sm transition-all duration-300"
            >
              {/* Image zoom on hover */}
              <img 
                src={item.url} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:blur-[2px]"
                loading="lazy"
              />

              {/* Hover overlay text content */}
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-5 transition-opacity duration-300 select-none">
                <span className="text-[9px] font-mono text-pink-400 uppercase font-bold tracking-widest mb-1">
                  {item.category}
                </span>
                <h3 className="text-xs sm:text-sm font-display font-bold text-white uppercase tracking-wide">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
