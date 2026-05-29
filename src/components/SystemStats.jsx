// SystemStats.jsx - Developer status telemetry and git commit matrix dashboard
import React, { useState, useEffect } from 'react';
import { Terminal, GitPullRequest, Code, Coffee, BookOpen } from 'lucide-react';
import { playSound } from './SoundManager';
import { aboutData, funFacts } from '../data/portfolioData';

// Generate mock Git contribution levels for 7 rows (days) x 24 columns (weeks)
const generateGitGrid = () => {
  const grid = [];
  const levels = ['bg-slate-900', 'bg-cyan-950/30', 'bg-cyan-900/40', 'bg-cyan-700/60', 'bg-cyan-500/80'];
  for (let r = 0; r < 7; r++) {
    const row = [];
    for (let c = 0; c < 24; c++) {
      // Pick random activity weight, bias towards some empty spaces
      const rand = Math.random();
      let val = 0;
      if (rand > 0.45) val = 1;
      if (rand > 0.7) val = 2;
      if (rand > 0.85) val = 3;
      if (rand > 0.95) val = 4;
      row.push(levels[val]);
    }
    grid.push(row);
  }
  return grid;
};

const LEARNING_LIST = [
  { name: "WebGPU / WGSL Shaders", progress: 65 },
  { name: "Distributed Consensus (Raft)", progress: 85 },
  { name: "LLM Fine-tuning & Embeddings", progress: 50 },
  { name: "eBPF Linux Kernel Tracing", progress: 40 }
];

export default function SystemStats() {
  const [gitMatrix, setGitMatrix] = useState([]);
  const [activeFact, setActiveFact] = useState(0);

  useEffect(() => {
    setGitMatrix(generateGitGrid());

    const timer = setInterval(() => {
      setActiveFact(prev => (prev + 1) % funFacts.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-16 max-w-6xl mx-auto px-4">
      {/* Git Contribution Board */}
      <div className="lg:col-span-2 glass-panel p-6 rounded-xl border border-cyan-500/10 hover:border-cyan-500/20 transition-all duration-300 relative group">
        <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 blur-2xl pointer-events-none rounded-full" />
        
        <div className="flex items-center space-x-2.5 mb-4">
          <GitPullRequest className="w-4 h-4 text-cyan-400" />
          <h3 className="font-display font-bold text-xs tracking-wider text-slate-200">
            TELEMETRY: GIT_CONTRIBUTION_MATRIX
          </h3>
        </div>

        {/* Contribution Matrix Grid */}
        <div className="flex flex-col space-y-1 overflow-x-auto pb-2 scrollbar-thin">
          {gitMatrix.map((row, rIdx) => (
            <div key={rIdx} className="flex space-x-1 min-w-[340px]">
              {row.map((cellClass, cIdx) => (
                <div 
                  key={cIdx} 
                  className={`w-3.5 h-3.5 rounded-[2px] transition-all duration-300 hover:scale-125 hover:shadow-cyber-neon ${cellClass}`}
                  title="Telemetry unit logged"
                />
              ))}
            </div>
          ))}
        </div>
        <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 mt-3 px-1 select-none">
          <span>1,420 commits in current sector</span>
          <div className="flex items-center space-x-1.5">
            <span>Less</span>
            <div className="w-2.5 h-2.5 bg-slate-900 rounded-[1px]" />
            <div className="w-2.5 h-2.5 bg-cyan-950/30 rounded-[1px]" />
            <div className="w-2.5 h-2.5 bg-cyan-900/40 rounded-[1px]" />
            <div className="w-2.5 h-2.5 bg-cyan-700/60 rounded-[1px]" />
            <div className="w-2.5 h-2.5 bg-cyan-500/80 rounded-[1px]" />
            <span>More</span>
          </div>
        </div>
      </div>

      {/* Currently Learning / Active Buffs */}
      <div className="glass-panel p-6 rounded-xl border border-purple-500/10 hover:border-purple-500/20 transition-all duration-300 relative">
        <div className="flex items-center space-x-2.5 mb-4">
          <BookOpen className="w-4 h-4 text-purple-400" />
          <h3 className="font-display font-bold text-xs tracking-wider text-slate-200">
            SYSTEM_UPGRADE: ACTIVE_LEARNING
          </h3>
        </div>

        <div className="space-y-3.5">
          {LEARNING_LIST.map((item) => (
            <div key={item.name} className="space-y-1">
              <div className="flex justify-between items-center text-[10px] font-mono">
                <span className="text-slate-300">{item.name}</span>
                <span className="text-purple-400 font-bold">{item.progress}%</span>
              </div>
              <div className="w-full h-1 bg-slate-900 rounded overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500" 
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Numerical Telemetry Stats row */}
      <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
        {aboutData.stats.map((stat, idx) => (
          <div 
            key={idx}
            className="glass-panel p-5 rounded-xl border border-cyan-500/5 hover:border-cyan-500/15 flex flex-col justify-between items-center text-center transition-all duration-300 group"
          >
            <span className="text-2xl md:text-3xl font-display font-black text-cyan-400 group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(0,243,255,0.2)]">
              {stat.value}
            </span>
            <span className="text-[9px] font-mono tracking-widest text-slate-500 mt-1 uppercase">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Cyber logs status crawler / Fun Facts Carousel */}
      <div className="lg:col-span-3 glass-panel p-3.5 rounded-lg border border-slate-800/80 flex items-center bg-slate-950/40 mt-2 font-mono text-[10px] md:text-xs">
        <span className="flex items-center text-cyan-500 mr-3 shrink-0 font-bold">
          <Terminal className="w-3.5 h-3.5 mr-1.5 animate-pulse" />
          [SYSTEM_LOG] &gt;
        </span>
        <span 
          key={activeFact} 
          className="text-slate-300 tracking-wide animate-[fadeIn_0.5s_ease-out_forwards]"
        >
          {funFacts[activeFact]}
        </span>
      </div>
    </div>
  );
}
