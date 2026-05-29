// Navbar.jsx - Frosted glass cyber navigation bar with telemetry tracking
import React, { useState, useEffect } from 'react';
import { Menu, X, ShieldAlert, Cpu } from 'lucide-react';
import SoundToggle, { playSound } from './SoundManager';
import { devMetadata } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Core', target: '#hero' },
  { label: 'Bio', target: '#about' },
  { label: 'Skills', target: '#skills' },
  { label: 'Repos', target: '#projects' },
  { label: 'Chronicle', target: '#experience' },
  { label: 'Contact', target: '#contact' }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress percentage
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
      
      // Update background state
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (target) => {
    setIsOpen(false);
    playSound.click();
    window.dispatchEvent(new Event('trigger-glitch-sweep'));
    
    setTimeout(() => {
      const el = document.querySelector(target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-black/60 backdrop-blur-md border-b border-cyan-500/10 py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo with glitching text */}
          <a 
            href="#hero" 
            onClick={(e) => { e.preventDefault(); handleNavClick('#hero'); }}
            className="flex items-center space-x-2 group cursor-pointer"
          >
            <div className="w-8 h-8 rounded border border-cyan-500/30 flex items-center justify-center bg-cyan-950/20 group-hover:border-cyan-400 group-hover:shadow-cyber-neon transition-all duration-300">
              <Cpu className="w-4 h-4 text-cyan-400 group-hover:text-purple-400 group-hover:rotate-90 transition-all duration-500" />
            </div>
            <span className="font-display font-black text-sm tracking-[0.2em] text-white">
              QN.<span className="text-cyan-400">CORE</span>
            </span>
          </a>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.target}
                href={link.target}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.target); }}
                onMouseEnter={playSound.hover}
                className="font-mono text-xs tracking-widest text-slate-400 hover:text-cyan-400 transition-colors duration-300 relative py-1 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Action cluster */}
          <div className="hidden md:flex items-center space-x-4">
            <SoundToggle />
            
            <a
              href={devMetadata.resumeUrl}
              onClick={playSound.click}
              onMouseEnter={playSound.hover}
              className="px-4 py-2 border border-purple-500/30 rounded bg-purple-950/10 text-xs font-mono tracking-widest text-purple-300 hover:text-white hover:border-purple-400 hover:shadow-cyber-purple transition-all duration-300"
            >
              DOWNLOAD.CV
            </a>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center space-x-3 md:hidden">
            <SoundToggle />
            <button
              onClick={() => { setIsOpen(!isOpen); playSound.click(); }}
              className="p-2 text-slate-400 hover:text-white border border-slate-800 rounded bg-slate-950/40"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Scroll Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-[1.5px] bg-slate-900">
          <div 
            className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 transition-all duration-75"
            style={{ 
              width: `${scrollProgress}%`,
              boxShadow: '0 0 8px rgba(0, 243, 255, 0.8)' 
            }}
          />
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col justify-center items-center md:hidden">
          <nav className="flex flex-col space-y-6 text-center">
            {NAV_LINKS.map((link) => (
              <a
                key={link.target}
                href={link.target}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.target); }}
                className="font-display text-lg tracking-widest text-slate-400 hover:text-cyan-400 hover:scale-105 transition-all duration-300"
              >
                {link.label.toUpperCase()}
              </a>
            ))}
            
            <div className="h-[1px] w-24 bg-slate-800 my-4 mx-auto" />
            
            <a
              href={devMetadata.resumeUrl}
              onClick={() => { setIsOpen(false); playSound.click(); }}
              className="px-6 py-3 border border-purple-500/40 rounded-lg text-sm font-mono tracking-widest text-purple-300 bg-purple-950/20"
            >
              DOWNLOAD RESUME
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
