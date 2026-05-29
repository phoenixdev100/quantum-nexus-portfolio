// Testimonials.jsx - Feedback from supervisors and mentors
import React, { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonialsData } from '../data/portfolioData';
import { playSound } from '../components/SoundManager';

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const handlePrev = () => {
    playSound.click();
    setIndex(prev => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const handleNext = () => {
    playSound.click();
    setIndex(prev => (prev + 1) % testimonialsData.length);
  };

  const current = testimonialsData[index];

  return (
    <section 
      id="testimonials" 
      className="relative py-24 bg-black/20 z-10 border-t border-slate-900/50"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-left max-w-3xl">
          <div className="font-mono text-xs text-purple-400 tracking-widest uppercase mb-2">
            /08 // FEEDBACK LOGS
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black text-white uppercase tracking-tight">
            Trust &amp; <span className="text-cyan-400">Verdicts</span>
          </h2>
          <div className="h-0.5 w-16 bg-purple-500 mt-4" />
        </div>

        {/* Carousel slide card */}
        <div className="max-w-3xl mx-auto glass-panel p-6 sm:p-10 rounded-2xl border border-cyan-500/10 shadow-cyber-neon/5 relative flex flex-col justify-between min-h-[250px]">
          
          <div className="absolute top-4 right-6 text-cyan-500/10 pointer-events-none">
            <Quote className="w-16 h-16 transform rotate-180" />
          </div>

          <div className="space-y-6">
            <p className="text-sm sm:text-base font-mono text-slate-300 leading-relaxed italic">
              "{current.quote}"
            </p>

            <div className="flex items-center space-x-3.5 border-t border-slate-900 pt-6">
              <img 
                src={current.avatar} 
                alt={current.author} 
                className="w-11 h-11 rounded-full border border-cyan-500/30 object-cover"
              />
              <div className="font-mono">
                <div className="text-sm text-white font-bold">{current.author}</div>
                <div className="text-[10px] text-slate-500">{current.role}</div>
              </div>
            </div>
          </div>

          {/* Slider buttons */}
          <div className="flex justify-end space-x-2 mt-6 select-none">
            <button
              onClick={handlePrev}
              onMouseEnter={playSound.hover}
              className="p-2 border border-slate-800 bg-slate-950 text-slate-400 hover:text-white rounded"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              onMouseEnter={playSound.hover}
              className="p-2 border border-slate-800 bg-slate-950 text-slate-400 hover:text-white rounded"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
