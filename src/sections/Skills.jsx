// Skills.jsx - Interactive competency metrics and technology indexes
import React, { useState } from 'react';
import { Cpu, Layout, Server, Sparkles } from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import { playSound } from '../components/SoundManager';

const CATEGORY_ICONS = [Cpu, Sparkles, Server];

export default function Skills() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section 
      id="skills" 
      className="relative min-h-screen py-24 flex flex-col justify-center bg-black/20 z-10"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-left max-w-3xl">
          <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase mb-2">
            /02 // CORE COMPETENCIES
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black text-white uppercase tracking-tight">
            Technical <span className="text-purple-400">Weaponry</span>
          </h2>
          <div className="h-0.5 w-16 bg-purple-500 mt-4" />
        </div>

        {/* Competencies Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          
          {/* Tabs Menu (Left Column on Desktop) */}
          <div className="flex flex-row lg:flex-col gap-3 overflow-x-auto pb-2 lg:pb-0 scrollbar-thin select-none">
            {skillsData.categories.map((category, idx) => {
              const Icon = CATEGORY_ICONS[idx] || Cpu;
              const isActive = idx === activeTab;
              return (
                <button
                  key={idx}
                  onClick={() => { setActiveTab(idx); playSound.click(); }}
                  onMouseEnter={playSound.hover}
                  className={`w-full text-left p-4 rounded-xl border flex items-center space-x-3 transition-all duration-300 shrink-0 lg:shrink ${
                    isActive 
                      ? 'bg-purple-500/10 border-purple-500/30 text-purple-300 shadow-cyber-purple' 
                      : 'glass-panel border-cyan-500/5 text-slate-500 hover:text-slate-300 hover:border-slate-800'
                  }`}
                >
                  <Icon className={`w-4.5 h-4.5 ${isActive ? 'text-purple-400' : 'text-slate-600'}`} />
                  <span className="font-display font-bold text-xs tracking-wider uppercase">
                    {category.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Tab Content Panel (Right Column on Desktop) */}
          <div className="lg:col-span-3 glass-panel p-6 sm:p-8 rounded-2xl border border-cyan-500/10 shadow-cyber-neon/5 relative min-h-[300px]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-3xl pointer-events-none rounded-full" />
            
            <div className="space-y-6">
              <h3 className="font-mono text-xs text-slate-500 uppercase tracking-widest border-b border-slate-900 pb-3 flex items-center">
                <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2 animate-pulse" />
                Index listing: {skillsData.categories[activeTab].name}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {skillsData.categories[activeTab].skills.map((skill, idx) => (
                  <div 
                    key={idx} 
                    className="space-y-2 group"
                    onMouseEnter={playSound.hover}
                  >
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-slate-300 group-hover:text-cyan-400 transition-colors duration-200">
                        {skill.name}
                      </span>
                      <span className="text-cyan-400 font-bold">{skill.level}%</span>
                    </div>

                    {/* Progress Bar Container */}
                    <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                      <div 
                        className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full transition-all duration-1000 ease-out" 
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Matrix Decorative Graphic */}
            <div className="absolute bottom-4 right-6 font-mono text-[8px] text-slate-700 select-none pointer-events-none hidden sm:block">
              <div>[GRID_MAPPING_TELEMETRY: ACTIVE]</div>
              <div>LEVEL_INDEX: MULTI_THREADED_CPU</div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
