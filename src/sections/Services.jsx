// Services.jsx - Service offerings cards
import React from 'react';
import { Sparkles, Cpu, Layers } from 'lucide-react';
import { servicesData } from '../data/portfolioData';
import { playSound } from '../components/SoundManager';

const SERVICE_ICONS = {
  sparkles: Sparkles,
  cpu: Cpu,
  layers: Layers
};

export default function Services() {
  return (
    <section 
      id="services" 
      className="relative py-24 bg-black/20 z-10 border-t border-slate-900/50"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-left max-w-3xl">
          <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase mb-2">
            /06 // CAPABILITIES
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black text-white uppercase tracking-tight">
            Core <span className="text-purple-400">Services</span>
          </h2>
          <div className="h-0.5 w-16 bg-cyan-500 mt-4" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {servicesData.map((svc) => {
            const Icon = SERVICE_ICONS[svc.icon] || Cpu;
            return (
              <div
                key={svc.id}
                onMouseEnter={playSound.hover}
                className="glass-panel p-6 rounded-xl border border-cyan-500/5 hover:border-cyan-500/20 shadow-sm transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="p-3 rounded bg-slate-900 border border-slate-800 text-cyan-400 w-fit">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-base md:text-lg font-display font-bold text-white uppercase tracking-wide">
                      {svc.title}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-400 font-mono leading-relaxed">
                      {svc.description}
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
