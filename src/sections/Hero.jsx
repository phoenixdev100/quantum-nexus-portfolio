// Hero.jsx - Landing showcase with cyberpunk typography and scroll overlays
import React, { useState, useEffect } from 'react';
import { ChevronDown, Shield, Server, Compass } from 'lucide-react';
import { playSound } from '../components/SoundManager';
import { devMetadata } from '../data/portfolioData';

const TYPED_ROLES = [
  "SYSTEMS DEVELOPER",
  "FULL-STACK ARCHITECT",
  "WEBGL CREATIVE DEVELOPER",
  "B.TECH COMPUTER SCIENCE"
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const fullText = TYPED_ROLES[roleIdx];
    const speed = isDeleting ? 30 : 70;

    if (!isDeleting && displayedText === fullText) {
      // Pause at full text
      timer = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIdx(prev => (prev + 1) % TYPED_ROLES.length);
    } else {
      timer = setTimeout(() => {
        setDisplayedText(prev => 
          isDeleting ? prev.slice(0, -1) : fullText.slice(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIdx]);

  const handleScrollTo = (id) => {
    playSound.click();
    window.dispatchEvent(new Event('trigger-glitch-sweep'));
    setTimeout(() => {
      document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 pt-20 overflow-hidden select-none z-10"
    >
      {/* HUD Frame overlays */}
      <div className="absolute top-24 left-8 text-left font-mono text-[9px] text-slate-600 hidden lg:block uppercase space-y-1">
        <div className="flex items-center text-cyan-500/80 font-bold">
          <Server className="w-3 h-3 mr-1 animate-pulse" />
          SYSTEM_NODE: active
        </div>
        <div>telemetry: 192.168.4.102</div>
        <div>uplink: latency_14ms</div>
      </div>

      <div className="absolute top-24 right-8 text-right font-mono text-[9px] text-slate-600 hidden lg:block uppercase space-y-1">
        <div className="flex items-center justify-end text-purple-500/80 font-bold">
          <Shield className="w-3 h-3 mr-1" />
          integrity: secure
        </div>
        <div>host: vercel_edge</div>
        <div>encryption: AES_256</div>
      </div>

      {/* Main typography */}
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="inline-flex items-center space-x-2 border border-cyan-500/20 bg-cyan-950/10 px-3 py-1 rounded-full text-cyan-400 font-mono text-[10px] tracking-widest uppercase">
          <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" />
          <span>{devMetadata.status}</span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-8xl font-display font-black tracking-tight leading-none text-white select-none">
          {devMetadata.name.split(' ')[0]}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
            {' '}{devMetadata.name.split(' ')[1]}
          </span>
        </h1>

        {/* Typing container */}
        <div className="h-8 flex items-center justify-center">
          <p className="font-mono text-xs sm:text-sm md:text-base tracking-[0.25em] text-slate-400 font-bold">
            &gt; {displayedText}
            <span className="w-2 h-4 bg-cyan-400 inline-block ml-1 animate-pulse" />
          </p>
        </div>

        <p className="max-w-xl mx-auto text-xs sm:text-sm text-slate-500 font-mono tracking-wider">
          {devMetadata.specialty}
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
          <button
            onClick={() => handleScrollTo('#contact')}
            onMouseEnter={playSound.hover}
            className="w-full sm:w-auto px-8 py-3.5 border border-cyan-400/30 bg-cyan-500/5 text-xs font-mono tracking-widest text-cyan-300 rounded hover:border-cyan-400 hover:shadow-cyber-neon hover:text-white transition-all duration-300"
          >
            INITIALIZE_UPLINK
          </button>
          
          <button
            onClick={() => handleScrollTo('#projects')}
            onMouseEnter={playSound.hover}
            className="w-full sm:w-auto px-8 py-3.5 border border-slate-800 bg-slate-950/40 text-xs font-mono tracking-widest text-slate-400 rounded hover:border-purple-500/40 hover:text-purple-300 hover:bg-purple-950/5 transition-all duration-300"
          >
            EXPLORE_REPOS
          </button>
        </div>
      </div>

      {/* Floating scroll down indicator */}
      <button
        onClick={() => handleScrollTo('#about')}
        onMouseEnter={playSound.hover}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-slate-600 hover:text-cyan-400 transition-colors duration-300 space-y-1 cursor-pointer"
        aria-label="Scroll down to about"
      >
        <span className="text-[8px] font-mono tracking-widest uppercase">SCROLL_DOWN</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </button>
    </section>
  );
}
