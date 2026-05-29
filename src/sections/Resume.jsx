// Resume.jsx - Technical curriculum vitae detail page
import React from 'react';
import { Printer, Mail, FileText } from 'lucide-react';
import { playSound } from '../components/SoundManager';
import { devMetadata, experienceData, educationData } from '../data/portfolioData';

export default function Resume() {
  const handlePrint = () => {
    playSound.click();
    window.print();
  };

  return (
    <section 
      id="resume" 
      className="relative py-24 bg-black/20 z-10 border-t border-slate-900/50 print:bg-white print:text-black print:py-0 print:border-none"
    >
      <div className="max-w-4xl mx-auto px-4 md:px-8 print:px-0">
        
        {/* CV Actions Menu */}
        <div className="mb-8 flex justify-end space-x-3 select-none print:hidden">
          <button
            onClick={handlePrint}
            onMouseEnter={playSound.hover}
            className="px-4 py-2 border border-slate-800 bg-slate-950 text-slate-400 hover:text-white rounded flex items-center space-x-2 text-xs font-mono tracking-widest cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>PRINT.CV</span>
          </button>
        </div>

        {/* Paper sheet representation */}
        <div className="glass-panel p-8 sm:p-12 rounded-2xl border border-cyan-500/10 print:border-none print:bg-white print:text-black print:shadow-none print:rounded-none">
          {/* Header */}
          <div className="border-b-2 border-cyan-500/30 pb-6 flex flex-col md:flex-row md:justify-between md:items-end gap-4 print:border-black">
            <div>
              <h2 className="text-3xl font-display font-black tracking-wide text-white print:text-black uppercase">
                {devMetadata.name}
              </h2>
              <p className="font-mono text-xs text-cyan-400 print:text-slate-700 mt-1 uppercase font-bold">
                {devMetadata.title}
              </p>
            </div>
            <div className="font-mono text-[10px] md:text-xs text-slate-500 space-y-1 print:text-slate-800">
              <div>LOC: {devMetadata.location}</div>
              <div>NET: <a href={`mailto:${devMetadata.email}`}>{devMetadata.email}</a></div>
            </div>
          </div>

          {/* Body grid */}
          <div className="mt-8 space-y-8 font-mono text-xs md:text-sm print:text-slate-800">
            
            {/* Experience */}
            <div className="space-y-4">
              <h3 className="text-sm font-display font-bold text-white print:text-black uppercase tracking-widest border-b border-slate-900 pb-1.5 flex items-center print:border-slate-300">
                <FileText className="w-4 h-4 text-cyan-400 mr-2 print:text-black" />
                PROFESSIONAL EXPERIENCE
              </h3>
              
              <div className="space-y-6">
                {experienceData.map((job, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between items-start font-bold">
                      <div>
                        <span className="text-slate-200 print:text-black">{job.role}</span>
                        <span className="text-purple-400 print:text-slate-700 ml-1">@ {job.company}</span>
                      </div>
                      <span className="text-slate-500 text-[10px] print:text-slate-800">{job.duration}</span>
                    </div>
                    <ul className="list-disc pl-5 space-y-1 text-slate-400 print:text-slate-800 text-[11px] md:text-xs">
                      {job.points.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="space-y-4">
              <h3 className="text-sm font-display font-bold text-white print:text-black uppercase tracking-widest border-b border-slate-900 pb-1.5 flex items-center print:border-slate-300">
                <FileText className="w-4 h-4 text-cyan-400 mr-2 print:text-black" />
                ACADEMIC CREDENTIALS
              </h3>
              
              <div className="space-y-6">
                {educationData.map((edu, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between items-start font-bold">
                      <div>
                        <span className="text-slate-200 print:text-black">{edu.degree}</span>
                        <div className="text-cyan-400 print:text-slate-700 text-xs mt-0.5">{edu.institution}</div>
                      </div>
                      <span className="text-slate-500 text-[10px] print:text-slate-800">{edu.duration}</span>
                    </div>
                    <ul className="list-disc pl-5 space-y-1 text-slate-400 print:text-slate-800 text-[11px] md:text-xs">
                      {edu.highlights.map((hl, hIdx) => (
                        <li key={hIdx}>{hl}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
