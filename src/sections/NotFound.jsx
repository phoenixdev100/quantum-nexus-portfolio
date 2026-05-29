// NotFound.jsx - Glitched 404 page with terminal command line game
import React, { useState, useEffect, useRef } from 'react';
import { Terminal, ShieldAlert, ArrowLeft } from 'lucide-react';
import { playSound } from '../components/SoundManager';

export default function NotFound({ onClose }) {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState([
    "ERROR 404: ADDR_UNRESOLVED",
    "SYSTEM SECURITY COMPROMISED // UNAUTHORIZED SECTOR REACHED.",
    "Input console override. Type 'help' for diagnostics."
  ]);
  const [matrixActive, setMatrixActive] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    // Focus terminal input
    inputRef.current?.focus();
    playSound.error();
  }, []);

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    let response = [];
    playSound.click();

    switch (trimmed) {
      case 'help':
        response = [
          "AVAILABLE OVERRIDES:",
          "  hack     - Execute brute-force system diagnostics",
          "  matrix   - Load matrix simulation overlay",
          "  clear    - Flush terminal scroll buffer",
          "  exit     - Return to core coordinate node"
        ];
        break;
      case 'hack':
        response = [
          "Executing bypass algorithms...",
          "[OK] Port scans: 0 open",
          "[OK] Memory inject: bypass active",
          "EASTER_EGG UNLOCKED: B.Tech curriculum fully indexed."
        ];
        playSound.success();
        break;
      case 'matrix':
        response = ["Loading matrix system interface... COMPLETE."];
        setMatrixActive(true);
        break;
      case 'clear':
        setLogs([]);
        return;
      case 'exit':
        onClose();
        return;
      default:
        response = [`ERROR: Command '${trimmed}' unresolved in registry.`];
        playSound.error();
    }

    setLogs(prev => [...prev, `> ${cmd}`, ...response]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      handleCommand(input);
      setInput('');
    }
  };

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black p-4 select-none font-mono">
      {/* Glitched matrix rain container */}
      {matrixActive && (
        <div className="absolute inset-0 bg-emerald-950/10 z-[0] flex flex-wrap justify-between overflow-hidden opacity-30 select-none pointer-events-none text-emerald-500 text-[8px] leading-none">
          {Array.from({ length: 40 }).map((_, idx) => (
            <div key={idx} className="animate-[scanline_4s_linear_infinite]" style={{ animationDelay: `${idx * 0.1}s` }}>
              {Array.from({ length: 30 }).map((_, cIdx) => (
                <div key={cIdx}>{Math.round(Math.random())}</div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Main core terminal panel */}
      <div className="w-full max-w-xl glass-panel p-6 rounded-xl border border-rose-500/20 shadow-cyber-pink relative z-10 flex flex-col justify-between min-h-[350px]">
        {/* Terminal Header bar */}
        <div className="flex justify-between items-center border-b border-rose-500/20 pb-3 mb-4 select-none">
          <div className="flex items-center space-x-2 text-rose-500">
            <ShieldAlert className="w-4.5 h-4.5 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest">Console Glitch Override</span>
          </div>
          <button
            onClick={onClose}
            onMouseEnter={playSound.hover}
            className="text-[10px] text-slate-500 hover:text-slate-200 flex items-center space-x-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>EXIT_SEC</span>
          </button>
        </div>

        {/* Logs Output display area */}
        <div className="flex-1 overflow-y-auto space-y-1.5 text-xs text-rose-400 select-none max-h-[220px] scrollbar-thin">
          {logs.map((log, idx) => (
            <div key={idx} className="break-all">
              {log}
            </div>
          ))}
        </div>

        {/* Console command prompt input */}
        <form onSubmit={handleSubmit} className="flex items-center border-t border-slate-900 pt-4 mt-4">
          <span className="text-rose-500 mr-2">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full bg-transparent border-0 outline-none text-xs text-rose-200 placeholder:text-rose-950 font-bold"
            placeholder="Type 'help' for diagnostics commands..."
          />
        </form>
      </div>
    </div>
  );
}
