import React from 'react';
import { Settings, Palette, Eye, ShieldAlert } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { useTheme } from '../context/ThemeContext';
import { ThemeMode } from '../types';

export const SettingsPage: React.FC = () => {
  const { theme, setTheme, reducedMotion, setReducedMotion, matrixMode, setMatrixMode } = useTheme();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)]">
        <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-2 font-mono font-bold text-sm">
          <Settings className="w-5 h-5" />
          <span>SYSTEM_SETTINGS // PREFERENCES</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white mb-2">
          Appearance & Platform Settings
        </h1>
      </div>

      {/* Theme Selector */}
      <CyberCard title="Cyber Theme Selection" icon={<Palette className="w-5 h-5" />}>
        <div className="space-y-4 font-mono text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              onClick={() => setTheme('cyber-blue')}
              className={`p-4 rounded-xl border flex flex-col items-center space-y-2 transition-all ${
                theme === 'cyber-blue' && !matrixMode
                  ? 'bg-[#00BFFF]/10 border-[#00BFFF] shadow-[0_0_15px_rgba(0,191,255,0.4)]'
                  : 'bg-cyber-card border-slate-800'
              }`}
            >
              <div className="w-8 h-8 rounded-full bg-[#00BFFF]"></div>
              <span className="font-bold text-white">CYBER BLUE</span>
              <span className="text-[10px] text-slate-400">Default Electric Blue</span>
            </button>

            <button
              onClick={() => setTheme('matrix-green')}
              className={`p-4 rounded-xl border flex flex-col items-center space-y-2 transition-all ${
                theme === 'matrix-green'
                  ? 'bg-[#00FF66]/10 border-[#00FF66] shadow-[0_0_15px_rgba(0,255,102,0.4)]'
                  : 'bg-cyber-card border-slate-800'
              }`}
            >
              <div className="w-8 h-8 rounded-full bg-[#00FF66]"></div>
              <span className="font-bold text-white">MATRIX GREEN</span>
              <span className="text-[10px] text-slate-400">Neon Green Hacker Mode</span>
            </button>

            <button
              onClick={() => setTheme('red-team')}
              className={`p-4 rounded-xl border flex flex-col items-center space-y-2 transition-all ${
                theme === 'red-team'
                  ? 'bg-[#FF3344]/10 border-[#FF3344] shadow-[0_0_15px_rgba(255,51,68,0.4)]'
                  : 'bg-cyber-card border-slate-800'
              }`}
            >
              <div className="w-8 h-8 rounded-full bg-[#FF3344]"></div>
              <span className="font-bold text-white">RED TEAM</span>
              <span className="text-[10px] text-slate-400">High-Alert Red Neon</span>
            </button>
          </div>
        </div>
      </CyberCard>

      {/* Accessibility & Motion */}
      <CyberCard title="Accessibility & Motion Controls" icon={<Eye className="w-5 h-5" />}>
        <div className="space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between p-3 bg-[#020409] rounded border border-slate-800">
            <div>
              <span className="text-white font-bold block">Reduced Motion Mode</span>
              <span className="text-slate-500 text-[11px]">Disables background canvas animations for low-power or motion-sensitive devices.</span>
            </div>
            <button
              onClick={() => setReducedMotion(!reducedMotion)}
              className={`px-3 py-1.5 rounded font-bold transition-all ${
                reducedMotion ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {reducedMotion ? 'ENABLED' : 'DISABLED'}
            </button>
          </div>
        </div>
      </CyberCard>
    </div>
  );
};
