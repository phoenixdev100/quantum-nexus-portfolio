// Experience.jsx - Job history timeline ledger
import React from 'react';
import { Briefcase, Calendar, CheckSquare } from 'lucide-react';
import { experienceData } from '../data/portfolioData';
import { playSound } from '../components/SoundManager';

export default function Experience() {
  return (
    <section 
      id="experience" 
      className="relative min-h-screen py-24 bg-black/20 z-10"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-left max-w-3xl">
          <div className="font-mono text-xs text-purple-400 tracking-widest uppercase mb-2">
            /04 // PROFESSIONAL LOGS
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black text-white uppercase tracking-tight">
            Work <span className="text-cyan-400">Chronicle</span>
          </h2>
          <div className="h-0.5 w-16 bg-cyan-500 mt-4" />
        </div>

        {/* Vertical Timeline container */}
        <div className="max-w-3xl mx-auto relative border-l border-slate-800/80 pl-6 md:pl-8 space-y-12">
          
          {experienceData.map((job, idx) => (
            <div 
              key={idx} 
              className="relative group"
              onMouseEnter={playSound.hover}
            >
              {/* Timeline circle node */}
              <div className="absolute -left-[35px] md:-left-[43px] top-1.5 w-4 h-4 rounded-full border-2 border-cyan-400 bg-black group-hover:scale-125 group-hover:shadow-cyber-neon transition-transform duration-300 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
              </div>

              <div className="space-y-4">
                {/* Meta header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs font-mono">
                  <div className="space-y-0.5">
                    <h3 className="text-base md:text-lg font-display font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {job.role}
                    </h3>
                    <span className="text-purple-400 font-bold">{job.company}</span>
                  </div>
                  <span className="flex items-center text-slate-500 mt-1.5 sm:mt-0 font-semibold">
                    <Calendar className="w-3.5 h-3.5 mr-1.5" />
                    {job.duration}
                  </span>
                </div>

                {/* Achievements points */}
                <div className="glass-panel p-5 rounded-xl border border-cyan-500/5 group-hover:border-cyan-500/15 transition-all duration-300 space-y-3">
                  {job.points.map((point, pIdx) => (
                    <div key={pIdx} className="flex items-start text-xs md:text-sm font-mono text-slate-400 leading-relaxed">
                      <span className="text-cyan-400 mr-2.5 mt-1 shrink-0 font-bold">»</span>
                      <p>{point}</p>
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
