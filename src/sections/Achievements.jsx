// Achievements.jsx - Awards, certificates, and hackathon wins
import React from 'react';
import { Trophy, Award, FileText } from 'lucide-react';
import { achievementsData } from '../data/portfolioData';
import { playSound } from '../components/SoundManager';

const ICON_MAP = {
  Hackathon: Trophy,
  Certification: Award,
  Academic: FileText
};

export default function Achievements() {
  return (
    <section 
      id="achievements" 
      className="relative py-24 bg-black/40 z-10 border-t border-slate-900/50"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-left max-w-3xl">
          <div className="font-mono text-xs text-pink-500 tracking-widest uppercase mb-2">
            /07 // MILESTONES
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black text-white uppercase tracking-tight">
            Key <span className="text-cyan-400">Achievements</span>
          </h2>
          <div className="h-0.5 w-16 bg-pink-500 mt-4" />
        </div>

        {/* List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {achievementsData.map((ach, idx) => {
            const Icon = ICON_MAP[ach.category] || Award;
            return (
              <div
                key={idx}
                onMouseEnter={playSound.hover}
                className="glass-panel p-6 rounded-xl border border-cyan-500/5 hover:border-cyan-500/20 shadow-sm transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                    <span className="text-pink-400 font-bold uppercase">{ach.category}</span>
                    <span>{ach.date}</span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-base font-display font-bold text-white tracking-wide flex items-center">
                      <Icon className="w-4 h-4 text-cyan-400 mr-2 shrink-0" />
                      {ach.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-mono leading-relaxed">
                      {ach.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
