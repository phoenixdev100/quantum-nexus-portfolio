// LoadingScreen.jsx - Cybernetic bootloader sequence for technical engineering vibe
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { playSound } from './SoundManager';

const loaderLogs = [
  "INITIALIZING QUANTUM CORE BOOT SECTOR...",
  "ALLOCATING DOUBLE-BUFFER MEMORY PAGES... SUCCESS",
  "ESTABLISHING SECURE WEB SOCKET LAYER (SSL-v3)... ACTIVE",
  "FETCHING SYNCED SCHEDULER MATRIX... OK",
  "LOADING WEBGL RENDER SOLVERS (GLSL ES 3.0)...",
  "SPAWNING GPGPU RIGID-BODY PARTICLES... 50,000 NODES OK",
  "INJECTING CORE DATA (B.TECH ACADEMIC SCHEMAS)... DONE",
  "COMPILING VESPER COMPLIER BINARIES... READY",
  "STARTING SYSTEMS TELEMETRY STREAM...",
  "QUANTUM NEXUS PROTOCOL ONLINE. ACCESS GRANTED."
];

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [visibleLogs, setVisibleLogs] = useState([]);

  useEffect(() => {
    // Log writing intervals
    const logInterval = setInterval(() => {
      if (logIndex < loaderLogs.length) {
        setVisibleLogs(prev => [...prev, loaderLogs[logIndex]].slice(-4)); // keep last 4 logs
        setLogIndex(prev => prev + 1);
        playSound.hover(); // plays soft sound on new log line
      }
    }, 450);

    return () => clearInterval(logInterval);
  }, [logIndex]);

  useEffect(() => {
    // Progress bar count
    const duration = 2800; // 2.8s total loading time
    const intervalTime = 30;
    const steps = duration / intervalTime;
    let stepCount = 0;

    const progressInterval = setInterval(() => {
      stepCount++;
      const currentProgress = Math.min(Math.round((stepCount / steps) * 100), 100);
      setProgress(currentProgress);

      if (currentProgress === 100) {
        clearInterval(progressInterval);
        setTimeout(() => {
          onComplete();
        }, 600);
      }
    }, intervalTime);

    return () => clearInterval(progressInterval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-black overflow-hidden select-none"
      exit={{ 
        opacity: 0,
        scale: 1.05,
        filter: "blur(20px)",
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
      }}
    >
      {/* Abstract Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.45)_50%)] bg-[length:100%_4px] pointer-events-none opacity-20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,243,255,0.06)_0%,transparent_70%)]" />

      {/* Loader HUD Ring */}
      <div className="relative w-48 h-48 flex items-center justify-center mb-8">
        <svg className="absolute w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {/* Track Ring */}
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="transparent"
            stroke="rgba(0, 243, 255, 0.05)"
            strokeWidth="2"
          />
          {/* Progress Ring */}
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="transparent"
            stroke="#00f3ff"
            strokeWidth="3"
            strokeDasharray={276.4}
            strokeDashoffset={276.4 - (276.4 * progress) / 100}
            strokeLinecap="round"
            className="transition-all duration-75"
            style={{
              filter: 'drop-shadow(0 0 8px rgba(0, 243, 255, 0.8))'
            }}
          />
        </svg>

        {/* Animated Inner Core */}
        <div className="w-36 h-36 rounded-full border border-cyber-purple/20 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm relative">
          <div className="absolute inset-0 rounded-full border border-dashed border-cyan-500/10 animate-[spin_40s_linear_infinite]" />
          <div className="absolute inset-2 rounded-full border border-dashed border-purple-500/10 animate-[spin_20s_linear_infinite_reverse]" />
          
          <span className="text-3xl font-display font-extrabold text-cyan-400 drop-shadow-[0_0_6px_rgba(0,243,255,0.4)]">
            {progress}%
          </span>
          <span className="text-[9px] font-mono tracking-widest text-purple-400 mt-1 uppercase">
            System Load
          </span>
        </div>
      </div>

      {/* Brand title */}
      <div className="text-center mb-6 z-10">
        <h1 className="text-2xl md:text-3xl font-display font-black tracking-[0.3em] text-white">
          QUANTUM<span className="text-cyan-400">NEXUS</span>
        </h1>
        <p className="text-xs font-mono tracking-widest text-slate-500 mt-1 uppercase">
          SECURE SYSTEMS TERMINAL CORE v1.0.4
        </p>
      </div>

      {/* Cyber logs output */}
      <div className="w-[90%] max-w-lg glass-panel p-4 rounded-lg font-mono text-[10px] md:text-xs text-left text-emerald-400/90 shadow-cyber-neon/5 relative z-10 border border-cyan-500/10 min-h-[110px]">
        <div className="absolute top-2.5 right-3.5 flex items-center space-x-1.5 text-slate-500">
          <Terminal className="w-3.5 h-3.5 animate-pulse" />
          <span className="text-[9px] uppercase tracking-wider font-bold">syslog</span>
        </div>
        <div className="space-y-1 mt-1 font-semibold select-none pointer-events-none">
          {visibleLogs.map((log, index) => (
            <div key={index} className="flex items-start">
              <span className="text-cyan-500 mr-2">&gt;</span>
              <span className="break-all">{log}</span>
            </div>
          ))}
          {progress < 100 && (
            <div className="flex items-center text-cyan-400">
              <span className="text-cyan-500 mr-2">&gt;</span>
              <span className="animate-pulse">LOADING SUB-SYSTEMS...</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
