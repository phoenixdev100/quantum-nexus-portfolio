// About.jsx - Personal bio, highlights, and system metrics dashboard
import React from 'react';
import { ShieldCheck, GraduationCap, Code2 } from 'lucide-react';
import { aboutData } from '../data/portfolioData';
import SystemStats from '../components/SystemStats';
import { playSound } from '../components/SoundManager';

const HIGHLIGHT_ICONS = [Code2, GraduationCap, ShieldCheck];

export default function About() {
  return (
    <section 
      id="about" 
      className="relative min-h-screen py-24 flex flex-col justify-center bg-black/40 z-10 border-t border-slate-900/50"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-left max-w-3xl">
          <div className="font-mono text-xs text-purple-400 tracking-widest uppercase mb-2">
            /01 // DEVELOPER DOSSIER
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black text-white uppercase tracking-tight">
            Architecting <span className="text-cyan-400">High-Performance</span> Logic
          </h2>
          <div className="h-0.5 w-16 bg-cyan-500 mt-4" />
        </div>

        {/* Narrative bio and highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          {/* Bio text (Left column) */}
          <div className="lg:col-span-3 space-y-6 text-sm md:text-base text-slate-400 leading-relaxed font-mono">
            {aboutData.bio.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Core highlights card (Right column) */}
          <div className="lg:col-span-2 space-y-4">
            {aboutData.highlights.map((highlight, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx];
              return (
                <div 
                  key={idx}
                  onMouseEnter={playSound.hover}
                  className="glass-panel p-5 rounded-xl border border-cyan-500/5 hover:border-cyan-500/15 hover:-translate-y-1 transition-all duration-300 flex items-start space-x-4"
                >
                  <div className="p-2 rounded bg-cyan-950/20 border border-cyan-500/20 text-cyan-400 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display font-bold text-xs tracking-wider text-slate-200">
                      {highlight.title.toUpperCase()}
                    </h4>
                    <p className="text-[11px] text-slate-500 font-mono leading-relaxed">
                      {highlight.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* System Stats (GitHub contributions, stats grid, fun facts) */}
        <SystemStats />

      </div>
    </section>
  );
}
