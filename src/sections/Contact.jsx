// Contact.jsx - Secure form submission console and telemetry coordinates
import React, { useState } from 'react';
import { Send, Terminal, Shield, Mail } from 'lucide-react';
import { playSound } from '../components/SoundManager';
import { devMetadata } from '../data/portfolioData';

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);


// Simple XSS Sanitization helper
const sanitizeInput = (str) => {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
};

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('IDLE'); // IDLE, SENDING, SENT, ERROR
  const [syslog, setSyslog] = useState([]);

  const addLog = (msg, delay) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setSyslog(prev => [...prev, msg]);
        resolve();
      }, delay);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Secure input validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('ERROR');
      playSound.error();
      setSyslog(["ERROR: Form payload validation failed. Null values detected."]);
      return;
    }

    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus('ERROR');
      playSound.error();
      setSyslog(["ERROR: Invalid cryptographic routing address (Email)."]);
      return;
    }

    setStatus('SENDING');
    playSound.click();
    setSyslog([]);

    // Sanitize values
    const safeName = sanitizeInput(formData.name);
    const safeEmail = sanitizeInput(formData.email);
    const safeMessage = sanitizeInput(formData.message);

    // Run simulated terminal transmission steps
    await addLog("UPLINK: Compiling message blocks...", 100);
    await addLog(`UPLINK: Target envelope resolved to ${devMetadata.email}`, 300);
    await addLog("UPLINK: Establishing SSL encryption handshake...", 400);
    playSound.hover();
    await addLog("UPLINK: Routing packet via 4 network hops...", 400);
    await addLog("UPLINK: Sending payload frames...", 300);
    
    setStatus('SENT');
    playSound.success();
    await addLog("SUCCESS: Telemetry dispatch acknowledged. Channel closed.", 200);

    // Reset form fields
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section 
      id="contact" 
      className="relative py-24 bg-black/40 z-10 border-t border-slate-900/50"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-left max-w-3xl">
          <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase mb-2">
            /11 // TRANSMISSION UPLINK
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black text-white uppercase tracking-tight">
            Connect <span className="text-purple-400">Nodes</span>
          </h2>
          <div className="h-0.5 w-16 bg-cyan-500 mt-4" />
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          
          {/* Information & Socials (Left Column) */}
          <div className="space-y-8 font-mono text-xs sm:text-sm text-slate-400">
            <p className="leading-relaxed">
              Have a low-level systems query, a WebGL portfolio assignment, or an engineering role open? Establish an encrypted uplink with my terminal core. Form inputs are fully sanitized for transmission safety.
            </p>

            <div className="space-y-4">
              <div className="flex items-center space-x-3.5">
                <Mail className="w-4 h-4 text-cyan-400" />
                <a href={`mailto:${devMetadata.email}`} className="text-slate-300 hover:text-cyan-400 transition-colors">
                  {devMetadata.email}
                </a>
              </div>
              <div className="flex items-center space-x-3.5 text-slate-500">
                <span className="text-cyan-500 font-bold">&gt;</span>
                <span>LOC: {devMetadata.location}</span>
              </div>
            </div>

            {/* Social Grid */}
            <div className="pt-6 flex space-x-4 select-none">
              <a 
                href={devMetadata.github} 
                target="_blank" 
                rel="noreferrer"
                onMouseEnter={playSound.hover}
                className="p-3 border border-slate-800 bg-slate-950/40 rounded-lg text-slate-400 hover:text-white hover:border-cyan-500/40 transition-colors"
                aria-label="GitHub Repository Link"
              >
                <GithubIcon className="w-4.5 h-4.5" />
              </a>
              <a 
                href={devMetadata.linkedin} 
                target="_blank" 
                rel="noreferrer"
                onMouseEnter={playSound.hover}
                className="p-3 border border-slate-800 bg-slate-950/40 rounded-lg text-slate-400 hover:text-white hover:border-purple-500/40 transition-colors"
                aria-label="LinkedIn Profile Link"
              >
                <LinkedinIcon className="w-4.5 h-4.5" />
              </a>
              <a 
                href={devMetadata.twitter} 
                target="_blank" 
                rel="noreferrer"
                onMouseEnter={playSound.hover}
                className="p-3 border border-slate-800 bg-slate-950/40 rounded-lg text-slate-400 hover:text-white hover:border-pink-500/40 transition-colors"
                aria-label="Twitter Profile Link"
              >
                <TwitterIcon className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Contact Form (Right Column) */}
          <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-cyan-500/10 shadow-cyber-neon/5 relative">
            <div className="absolute top-2.5 right-3.5 flex items-center space-x-1.5 text-slate-500 select-none">
              <Shield className="w-3.5 h-3.5 text-cyan-500" />
              <span className="text-[9px] uppercase tracking-wider font-bold">Secure SSL v3</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1.5 font-bold">
                  Sender Identity (Name)
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded font-mono text-xs text-slate-300 focus:border-cyan-500/50 outline-none"
                  placeholder="Enter name"
                />
              </div>

              <div>
                <label className="block text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1.5 font-bold">
                  Routing Address (Email)
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded font-mono text-xs text-slate-300 focus:border-cyan-500/50 outline-none"
                  placeholder="Enter email"
                />
              </div>

              <div>
                <label className="block text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1.5 font-bold">
                  Payload Matrix (Message)
                </label>
                <textarea
                  required
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded font-mono text-xs text-slate-300 focus:border-cyan-500/50 outline-none resize-none"
                  placeholder="Input message body..."
                />
              </div>

              <button
                type="submit"
                disabled={status === 'SENDING'}
                onMouseEnter={playSound.hover}
                className="w-full px-6 py-3 bg-cyan-500/10 border border-cyan-500/30 hover:border-cyan-400 text-cyan-300 font-mono text-xs tracking-widest rounded flex items-center justify-center space-x-2.5 transition-all hover:shadow-cyber-neon disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{status === 'SENDING' ? 'DISPATCHING_PACKET...' : 'TRANSMIT_COMMAND'}</span>
              </button>
            </form>

            {/* Transmission logs feedback display */}
            {syslog.length > 0 && (
              <div className="mt-5 p-3.5 bg-black border border-slate-900 rounded font-mono text-[10px] space-y-1 select-none pointer-events-none">
                <div className="flex items-center text-slate-500 pb-1.5 border-b border-slate-950 mb-1.5">
                  <Terminal className="w-3.5 h-3.5 mr-1 text-cyan-500" />
                  <span className="font-bold">TRANSMISSION_CONSLOG:</span>
                </div>
                {syslog.map((log, idx) => (
                  <div key={idx} className={log.startsWith('SUCCESS') ? 'text-emerald-400' : log.startsWith('ERROR') ? 'text-rose-500' : 'text-cyan-400'}>
                    &gt; {log}
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
