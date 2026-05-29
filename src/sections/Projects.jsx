// Projects.jsx - Filterable repository gallery and case studies
import React, { useState } from 'react';
import { ExternalLink, Database, Layers, Brain, Terminal, X } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { playSound } from '../components/SoundManager';

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);


const CATEGORIES = ["ALL", "SYSTEMS & COMPILERS", "COMPUTER GRAPHICS", "WEB APPLICATIONS"];

export default function Projects() {
  const [filter, setFilter] = useState("ALL");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = projectsData.filter(proj => 
    filter === "ALL" || proj.category.toUpperCase() === filter
  );

  const handleOpenProject = (proj) => {
    playSound.click();
    setSelectedProject(proj);
  };

  const handleCloseProject = () => {
    playSound.click();
    setSelectedProject(null);
  };

  return (
    <section 
      id="projects" 
      className="relative min-h-screen py-24 bg-black/40 z-10 border-t border-slate-900/50"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="mb-12 text-left max-w-3xl">
          <div className="font-mono text-xs text-pink-500 tracking-widest uppercase mb-2">
            /03 // PROJECT REPOSITORY
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black text-white uppercase tracking-tight">
            Engineering <span className="text-cyan-400">Showcase</span>
          </h2>
          <div className="h-0.5 w-16 bg-pink-500 mt-4" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2.5 mb-12 select-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => { setFilter(cat); playSound.click(); }}
              onMouseEnter={playSound.hover}
              className={`px-4 py-2 rounded text-[10px] font-mono tracking-wider transition-all duration-350 border ${
                filter === cat
                  ? 'bg-pink-500/10 border-pink-500/40 text-pink-300 shadow-cyber-pink'
                  : 'bg-black/40 border-slate-800 text-slate-500 hover:text-slate-300 hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              onClick={() => handleOpenProject(proj)}
              onMouseEnter={playSound.hover}
              className="glass-panel p-6 rounded-xl border border-cyan-500/5 hover:border-cyan-500/20 shadow-sm transition-all duration-300 cursor-pointer flex flex-col justify-between group hover:-translate-y-1 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/5 blur-2xl pointer-events-none rounded-full group-hover:bg-cyan-500/10 transition-colors" />

              <div className="space-y-4">
                {/* Meta details */}
                <div className="flex justify-between items-center text-[9px] font-mono text-slate-500">
                  <span className="text-pink-400 font-bold uppercase">{proj.category}</span>
                  {proj.featured && (
                    <span className="px-2 py-0.5 border border-cyan-500/30 text-cyan-400 bg-cyan-950/20 rounded">
                      FEATURED
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg md:text-xl font-display font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-mono leading-relaxed line-clamp-2">
                    {proj.tagline}
                  </p>
                </div>
              </div>

              {/* Badges footer */}
              <div className="flex flex-wrap gap-1.5 mt-6">
                {proj.tech.slice(0, 3).map((tag, idx) => (
                  <span 
                    key={idx}
                    className="text-[9px] font-mono bg-slate-950 border border-slate-900 text-slate-500 px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
                {proj.tech.length > 3 && (
                  <span className="text-[9px] font-mono text-slate-600 px-1 py-0.5">
                    +{proj.tech.length - 3}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Case Study Modal drawer overlay */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="w-full max-w-2xl glass-panel-purple rounded-xl overflow-hidden border border-purple-500/20 shadow-cyber-purple max-h-[90vh] flex flex-col">
            
            {/* Header */}
            <div className="flex justify-between items-center border-b border-slate-900 p-5 bg-slate-950/40">
              <div>
                <span className="text-[10px] font-mono text-purple-400 uppercase font-bold tracking-widest">
                  {selectedProject.category}
                </span>
                <h3 className="text-xl md:text-2xl font-display font-extrabold text-white">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                onClick={handleCloseProject}
                className="p-2 border border-slate-800 rounded bg-slate-950 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable details */}
            <div className="p-6 overflow-y-auto space-y-6 scrollbar-thin text-xs md:text-sm font-mono text-slate-400 leading-relaxed">
              
              <div className="space-y-2">
                <h4 className="text-slate-200 font-bold text-[10px] tracking-widest uppercase border-l-2 border-cyan-400 pl-2">
                  OVERVIEW
                </h4>
                <p>{selectedProject.longDescription}</p>
              </div>

              {/* Stats panel if exists */}
              {selectedProject.stats && (
                <div className="grid grid-cols-2 gap-4 bg-slate-950/60 border border-slate-900 p-4 rounded-lg">
                  {Object.entries(selectedProject.stats).map(([key, val]) => (
                    <div key={key} className="space-y-1">
                      <span className="text-[9px] text-slate-500 uppercase">{key}</span>
                      <div className="text-cyan-400 font-bold text-xs">{val}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Challenges & Solutions */}
              {selectedProject.challenges && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                  <div className="space-y-1 bg-red-950/10 border border-red-500/10 p-4 rounded-lg">
                    <span className="text-[9px] text-rose-400 uppercase font-bold">THE CHALLENGE</span>
                    <p className="text-slate-400 text-xs">{selectedProject.challenges}</p>
                  </div>
                  <div className="space-y-1 bg-emerald-950/10 border border-emerald-500/10 p-4 rounded-lg">
                    <span className="text-[9px] text-emerald-400 uppercase font-bold">THE SOLUTION</span>
                    <p className="text-slate-400 text-xs">{selectedProject.solutions}</p>
                  </div>
                </div>
              )}

              {/* Tech Stack list */}
              <div className="space-y-2">
                <h4 className="text-slate-200 font-bold text-[10px] tracking-widest uppercase">
                  COMPILATION UTILITIES
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tag, idx) => (
                    <span 
                      key={idx}
                      className="px-2.5 py-1 border border-purple-500/20 bg-purple-950/10 text-purple-300 rounded text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA bottom actions */}
            <div className="bg-slate-950/60 border-t border-slate-900 p-5 flex justify-end space-x-3.5 select-none">
              <a
                href={selectedProject.githubLink}
                target="_blank"
                rel="noreferrer"
                onClick={playSound.click}
                className="px-4 py-2 border border-slate-800 bg-slate-950 rounded flex items-center space-x-2 text-slate-400 hover:text-white"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Source Code</span>
              </a>
              <a
                href={selectedProject.demoLink}
                target="_blank"
                rel="noreferrer"
                onClick={playSound.click}
                className="px-4 py-2 border border-cyan-500/30 bg-cyan-950/20 rounded flex items-center space-x-2 text-cyan-300 hover:text-white hover:border-cyan-400"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Launch Live</span>
              </a>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
