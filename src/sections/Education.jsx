// Education.jsx - Academic history and course details
import React from 'react';
import { GraduationCap, Award, Calendar } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import { playSound } from '../components/SoundManager';

export default function Education() {
  return (
    <section 
      id="education" 
      className="relative py-24 bg-black/40 z-10 border-t border-slate-900/50"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-left max-w-3xl">
          <div className="font-mono text-xs text-pink-500 tracking-widest uppercase mb-2">
            /05 // ACADEMIC RECORD
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black text-white uppercase tracking-tight">
            Education <span className="text-purple-400">Ledger</span>
          </h2>
          <div className="h-0.5 w-16 bg-pink-500 mt-4" />
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {educationData.map((edu, idx) => (
            <div
              key={idx}
              onMouseEnter={playSound.hover}
              className="glass-panel p-6 rounded-xl border border-cyan-500/5 hover:border-cyan-500/15 hover:-translate-y-1 transition-all duration-300 relative flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 blur-2xl pointer-events-none rounded-full" />
              
              <div className="space-y-4">
                <div className="flex justify-between items-start text-xs font-mono">
                  <div className="p-2.5 rounded bg-purple-950/20 border border-purple-500/20 text-purple-400">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="flex items-center text-slate-500 font-semibold">
                    <Calendar className="w-3.5 h-3.5 mr-1" />
                    {edu.duration}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg font-display font-bold text-white">
                    {edu.degree}
                  </h3>
                  <span className="text-cyan-400 font-mono text-xs block font-bold">{edu.institution}</span>
                </div>

                {/* Highlights listing */}
                <div className="space-y-2 pt-2 border-t border-slate-900">
                  {edu.highlights.map((hl, hlIdx) => (
                    <div key={hlIdx} className="flex items-start text-xs font-mono text-slate-400 leading-relaxed">
                      <span className="text-cyan-400 mr-2 font-bold">&gt;</span>
                      <p>{hl}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
