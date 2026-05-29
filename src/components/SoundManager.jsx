// SoundManager.jsx - Programmatic Web Audio API synthesiser for high-fidelity UI sounds
import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

let audioCtx = null;
let globalMute = true;

const getAudioContext = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
};

export const playSound = {
  click: () => {
    if (globalMute) return;
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.1);
      
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch (e) {
      console.warn("Audio playback failed", e);
    }
  },

  hover: () => {
    if (globalMute) return;
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.setValueAtTime(1000, ctx.currentTime + 0.02);
      
      gain.gain.setValueAtTime(0.015, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch (e) {}
  },

  success: () => {
    if (globalMute) return;
    try {
      const ctx = getAudioContext();
      const now = ctx.currentTime;
      const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
      
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        
        gain.gain.setValueAtTime(0.0, now + idx * 0.08);
        gain.gain.linearRampToValueAtTime(0.04, now + idx * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.25);
      });
    } catch (e) {}
  },

  startup: () => {
    if (globalMute) return;
    try {
      const ctx = getAudioContext();
      const now = ctx.currentTime;
      
      // Sub sweep
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(40, now);
      osc1.frequency.exponentialRampToValueAtTime(150, now + 1.2);
      gain1.gain.setValueAtTime(0.0, now);
      gain1.gain.linearRampToValueAtTime(0.05, now + 0.3);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
      
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start();
      osc1.stop(now + 1.2);
      
      // High synth shimmer
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(880, now + 0.3);
      osc2.frequency.exponentialRampToValueAtTime(1760, now + 0.9);
      gain2.gain.setValueAtTime(0.0, now + 0.3);
      gain2.gain.linearRampToValueAtTime(0.02, now + 0.5);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
      
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.3);
      osc2.stop(now + 1.0);
    } catch (e) {}
  },

  error: () => {
    if (globalMute) return;
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(60, ctx.currentTime + 0.3);
      
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch (e) {}
  }
};

export default function SoundToggle() {
  const [muted, setMuted] = useState(globalMute);

  useEffect(() => {
    // Sync mute state on initial render
    globalMute = muted;
  }, [muted]);

  const toggleMute = () => {
    const nextMute = !muted;
    globalMute = nextMute;
    setMuted(nextMute);
    if (!nextMute) {
      // Trigger Web Audio activation
      getAudioContext();
      setTimeout(() => playSound.startup(), 100);
    }
  };

  return (
    <button
      onClick={toggleMute}
      onMouseEnter={playSound.hover}
      className="p-2.5 rounded-full border border-cyber-border/40 bg-black/40 backdrop-blur-md text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 shadow-sm transition-all duration-300"
      aria-label={muted ? "Unmute sound effects" : "Mute sound effects"}
      title={muted ? "Enable audio telemetry" : "Disable audio telemetry"}
    >
      {muted ? <VolumeX className="w-4.5 h-4.5" /> : <Volume2 className="w-4.5 h-4.5 text-cyan-400 animate-pulse" />}
    </button>
  );
}
