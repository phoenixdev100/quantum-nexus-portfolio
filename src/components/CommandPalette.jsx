// CommandPalette.jsx - Ctrl+K Keyboard console for search and telemetry overrides
import React, { useState, useEffect, useRef } from 'react';
import { Search, Terminal, CornerDownLeft, Volume2, Shield, Eye, HelpCircle } from 'lucide-react';
import { playSound } from './SoundManager';

const COMMANDS = [
  { id: 'sec-hero', title: 'Navigate: System Core (Hero)', icon: Terminal, action: 'scroll', target: '#hero' },
  { id: 'sec-about', title: 'Navigate: Developer Dossier (About)', icon: Terminal, action: 'scroll', target: '#about' },
  { id: 'sec-skills', title: 'Navigate: Skills Index', icon: Terminal, action: 'scroll', target: '#skills' },
  { id: 'sec-projects', title: 'Navigate: Repository (Projects)', icon: Terminal, action: 'scroll', target: '#projects' },
  { id: 'sec-experience', title: 'Navigate: Log Chronicles (Experience)', icon: Terminal, action: 'scroll', target: '#experience' },
  { id: 'sec-education', title: 'Navigate: Academy (Education)', icon: Terminal, action: 'scroll', target: '#education' },
  { id: 'sec-services', title: 'Navigate: Core Capabilities (Services)', icon: Terminal, action: 'scroll', target: '#services' },
  { id: 'sec-achievements', title: 'Navigate: Milestones (Achievements)', icon: Terminal, action: 'scroll', target: '#achievements' },
  { id: 'sec-blog', title: 'Navigate: Transmissions (Blog)', icon: Terminal, action: 'scroll', target: '#blog' },
  { id: 'sec-gallery', title: 'Navigate: Visual Array (Gallery)', icon: Terminal, action: 'scroll', target: '#gallery' },
  { id: 'sec-contact', title: 'Navigate: Transmission Uplink (Contact)', icon: Terminal, action: 'scroll', target: '#contact' },
  { id: 'cmd-sound', title: 'System: Audio Toggle', icon: Volume2, action: 'exec', code: 'SOUND' },
  { id: 'cmd-game', title: 'System: Trigger Console Game', icon: HelpCircle, action: 'exec', code: 'GAME' }
];

export default function CommandPalette({ onOpenGame }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const modalRef = useRef(null);
  const inputRef = useRef(null);

  // Monitor keys
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen(prev => !prev);
        playSound.click();
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Set focus
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setActiveIndex(0);
      setSearch('');
    }
  }, [isOpen]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const filteredCommands = COMMANDS.filter(cmd => 
    cmd.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (cmd) => {
    setIsOpen(false);
    playSound.click();

    if (cmd.action === 'scroll') {
      window.dispatchEvent(new Event('trigger-glitch-sweep'));
      setTimeout(() => {
        const el = document.querySelector(cmd.target);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    } else if (cmd.action === 'exec') {
      if (cmd.code === 'SOUND') {
        // Toggle sound by clicking the SoundToggle icon in the UI
        const soundBtn = document.querySelector('button[aria-label*="sound"]');
        soundBtn?.click();
      } else if (cmd.code === 'GAME') {
        onOpenGame();
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex(prev => (prev + 1) % filteredCommands.length);
      playSound.hover();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      playSound.hover();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[activeIndex]) {
        handleSelect(filteredCommands[activeIndex]);
      }
    }
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 left-6 z-40 hidden md:block">
        <button
          onClick={() => { setIsOpen(true); playSound.click(); }}
          className="flex items-center space-x-2 text-[10px] font-mono tracking-widest text-slate-500 bg-black/40 backdrop-blur-md px-3.5 py-2 rounded-lg border border-cyber-border/30 hover:border-cyan-500/40 hover:text-cyan-400 transition-all duration-300 shadow-sm"
        >
          <Search className="w-3.5 h-3.5" />
          <span>CONSOLE COMMANDS</span>
          <kbd className="bg-slate-900 border border-slate-700/60 px-1.5 py-0.5 rounded text-[8px] text-slate-400 font-bold select-none">
            CTRL K
          </kbd>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div 
        ref={modalRef}
        className="w-full max-w-lg glass-panel rounded-xl overflow-hidden shadow-cyber-neon border border-cyan-500/20"
      >
        {/* Search header input */}
        <div className="flex items-center border-b border-cyber-border/40 p-4">
          <Search className="w-5 h-5 text-cyan-400 mr-3 animate-pulse" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Input system command..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setActiveIndex(0); }}
            onKeyDown={handleKeyDown}
            className="w-full bg-transparent border-0 outline-none text-slate-200 font-mono text-sm placeholder:text-slate-600"
          />
          <span className="text-[10px] font-mono bg-cyan-950 text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded select-none">
            SYSTEM
          </span>
        </div>

        {/* Commands list */}
        <div className="max-h-[300px] overflow-y-auto p-2">
          {filteredCommands.length > 0 ? (
            filteredCommands.map((cmd, idx) => {
              const Icon = cmd.icon;
              const isSelected = idx === activeIndex;
              return (
                <div
                  key={cmd.id}
                  onClick={() => handleSelect(cmd)}
                  onMouseEnter={() => { setActiveIndex(idx); playSound.hover(); }}
                  className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all duration-150 ${
                    isSelected 
                      ? 'bg-cyan-500/10 border-l-2 border-cyan-400 text-cyan-200' 
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-cyan-400' : 'text-slate-600'}`} />
                    <span className="font-mono text-xs tracking-wider">{cmd.title}</span>
                  </div>
                  {isSelected && (
                    <div className="flex items-center space-x-1 text-[8px] font-mono text-cyan-500">
                      <span>RUN</span>
                      <CornerDownLeft className="w-3 h-3" />
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="flex flex-col items-center justify-center p-8 text-center">
              <Shield className="w-8 h-8 text-rose-500/40 mb-2" />
              <p className="font-mono text-xs text-rose-400">Command unresolved in system tables.</p>
            </div>
          )}
        </div>

        {/* Footer help keys */}
        <div className="bg-slate-950/80 border-t border-cyber-border/20 px-4 py-2.5 flex justify-between items-center text-[9px] font-mono text-slate-600 select-none">
          <div className="flex space-x-4">
            <span>↑↓ Navigate</span>
            <span>ENTER Execute</span>
          </div>
          <span>ESC Close</span>
        </div>
      </div>
    </div>
  );
}
