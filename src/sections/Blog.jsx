// Blog.jsx - Developer technical logs reader
import React, { useState } from 'react';
import { Search, BookOpen, Clock, Calendar, ArrowRight, X } from 'lucide-react';
import { blogData } from '../data/portfolioData';
import { playSound } from '../components/SoundManager';

export default function Blog() {
  const [search, setSearch] = useState('');
  const [selectedPost, setSelectedPost] = useState(null);

  const filteredPosts = blogData.filter(post => 
    post.title.toLowerCase().includes(search.toLowerCase()) ||
    post.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenPost = (post) => {
    playSound.click();
    setSelectedPost(post);
  };

  const handleClosePost = () => {
    playSound.click();
    setSelectedPost(null);
  };

  return (
    <section 
      id="blog" 
      className="relative py-24 bg-black/40 z-10 border-t border-slate-900/50"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="mb-12 text-left max-w-3xl flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase mb-2">
              /09 // TRANSMISSIONS
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-black text-white uppercase tracking-tight">
              Technical <span className="text-purple-400">Logs</span>
            </h2>
            <div className="h-0.5 w-16 bg-cyan-500 mt-4" />
          </div>

          {/* Search bar inside header */}
          <div className="relative w-full md:w-72 select-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search logs database..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 placeholder:text-slate-600 focus:border-cyan-500/50 outline-none"
            />
          </div>
        </div>

        {/* Listing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => handleOpenPost(post)}
              onMouseEnter={playSound.hover}
              className="glass-panel p-6 rounded-xl border border-cyan-500/5 hover:border-cyan-500/20 shadow-sm transition-all duration-300 cursor-pointer flex flex-col justify-between group hover:-translate-y-1"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center text-[9px] font-mono text-slate-500">
                  <span className="text-cyan-400 font-bold uppercase">{post.category}</span>
                  <span className="flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {post.readTime}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-base font-display font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-mono leading-relaxed line-clamp-3">
                    {post.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-center text-[10px] font-mono text-cyan-400 mt-6 group-hover:text-purple-400 transition-colors">
                <span>READ_TRANSMISSION</span>
                <ArrowRight className="w-3 h-3 ml-1.5 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Slide-out post reader drawer */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-xl h-full bg-slate-950 border-l border-cyan-500/10 p-6 sm:p-10 flex flex-col justify-between animate-[slideIn_0.3s_ease-out_forwards] overflow-y-auto scrollbar-thin">
            
            {/* Header info */}
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-slate-900 pb-5">
                <div className="flex items-center space-x-4 text-[10px] font-mono text-slate-500">
                  <span className="text-cyan-400 font-bold uppercase">{selectedPost.category}</span>
                  <span className="flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1" />
                    {selectedPost.date}
                  </span>
                </div>
                <button
                  onClick={handleClosePost}
                  className="p-2 border border-slate-800 rounded bg-slate-900 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3 className="text-xl md:text-2xl font-display font-black text-white leading-tight">
                {selectedPost.title}
              </h3>
            </div>

            {/* Content body */}
            <div className="flex-1 py-8 font-mono text-xs md:text-sm text-slate-400 leading-relaxed space-y-6">
              {/* Formatted display of post content */}
              {selectedPost.content.split('\n\n').map((block, idx) => {
                if (block.startsWith('###')) {
                  return (
                    <h4 key={idx} className="text-white font-display font-bold text-xs tracking-wider uppercase pt-4 border-b border-slate-900 pb-2">
                      {block.replace('###', '').trim()}
                    </h4>
                  );
                }
                if (block.startsWith('```')) {
                  // Code block rendering
                  const codeLines = block.replace(/```[a-z]*/, '').replace(/```/, '').trim();
                  return (
                    <pre key={idx} className="bg-black/60 border border-cyan-500/10 p-4 rounded-lg overflow-x-auto text-[10px] sm:text-xs text-emerald-400">
                      <code>{codeLines}</code>
                    </pre>
                  );
                }
                return <p key={idx}>{block}</p>;
              })}
            </div>

            {/* Footer status info */}
            <div className="border-t border-slate-900 pt-6 flex justify-between items-center text-[10px] font-mono text-slate-500 select-none">
              <span>Telemetry: read_finished</span>
              <span>QN.TRANSMIT_CONSOLE</span>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
