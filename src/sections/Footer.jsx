// Footer.jsx - Cybernetic telemetry footer with clock and spotify widget
import React, { useState, useEffect } from 'react';
import { Cpu, Wifi, Radio } from 'lucide-react';
import { devMetadata } from '../data/portfolioData';

export default function Footer() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative bg-black border-t border-slate-900/60 py-10 z-10 select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-6 font-mono text-[9px] md:text-[10px] text-slate-500 uppercase tracking-widest">
        
        {/* Local time and integrity status */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-center md:text-left">
          <div className="flex items-center text-cyan-400 font-bold">
            <Cpu className="w-3.5 h-3.5 mr-1.5" />
            <span>SYS_TIME: {time}</span>
          </div>
          <div className="flex items-center text-emerald-400 font-bold">
            <Wifi className="w-3.5 h-3.5 mr-1.5 animate-pulse" />
            <span>LINK_OK: 100% SECURE</span>
          </div>
        </div>

        {/* Mock Spotify overlay widget */}
        <div className="flex items-center space-x-2 text-purple-400 bg-purple-950/15 border border-purple-500/10 px-3.5 py-1.5 rounded-full select-none">
          <Radio className="w-3.5 h-3.5 animate-spin" />
          <span className="font-bold">SPOTIFY: PLAYING // 'STROBE' - DEADMAU5</span>
        </div>

        {/* Brand stamp */}
        <div className="text-center md:text-right">
          <span>&copy; {new Date().getFullYear()} {devMetadata.name}. DESIGNED FOR SPATIAL CORE.</span>
        </div>

      </div>
    </footer>
  );
}
