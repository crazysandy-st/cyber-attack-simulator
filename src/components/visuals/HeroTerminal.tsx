import React, { useState, useEffect } from 'react';
import { Terminal, ShieldCheck } from 'lucide-react';

const INITIAL_LOGS = [
  '> Initializing Security Lab...',
  '> Loading core security modules...',
  '> SQL Injection module loaded [SANDBOXED]',
  '> XSS module loaded [SAFE ENCODING]',
  '> Password Security module loaded [ENTROPY ENGINE]',
  '> Packet Flow & Network module loaded [SYNTHETIC TOPOLOGY]',
  '> Defense & Prevention Engine ready',
  'SYSTEM STATUS: SECURE (100% EDUCATIONAL BOUNDARY)',
];

export const HeroTerminal: React.FC = () => {
  const [displayedLogs, setDisplayedLogs] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < INITIAL_LOGS.length) {
      const timeout = setTimeout(() => {
        setDisplayedLogs(prev => [...prev, INITIAL_LOGS[currentIndex]]);
        setCurrentIndex(prev => prev + 1);
      }, 350);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex]);

  return (
    <div className="w-full max-w-xl glass-panel-glow rounded-xl border border-[var(--cyber-primary)] shadow-2xl overflow-hidden font-mono text-xs sm:text-sm">
      <div className="flex items-center justify-between px-4 py-3 bg-[#050A12] border-b border-slate-800">
        <div className="flex items-center space-x-2 text-[var(--cyber-primary)] font-bold">
          <Terminal className="w-4 h-4" />
          <span>SOC_LAB_BOOT_SEQUENCE // PORT: 5000</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
        </div>
      </div>

      <div className="p-4 h-56 overflow-y-auto space-y-2 bg-[#020409]/90">
        {displayedLogs.map((log, idx) => (
          <div
            key={idx}
            className={`${
              log.includes('SYSTEM STATUS')
                ? 'text-[#00FF66] font-bold flex items-center space-x-2 pt-2 border-t border-slate-800'
                : 'text-slate-300'
            }`}
          >
            {log.includes('SYSTEM STATUS') && <ShieldCheck className="w-4 h-4 text-[#00FF66]" />}
            <span>{log}</span>
          </div>
        ))}
        {currentIndex < INITIAL_LOGS.length && (
          <div className="inline-block w-2 h-4 bg-[var(--cyber-primary)] animate-pulse ml-1"></div>
        )}
      </div>
    </div>
  );
};
