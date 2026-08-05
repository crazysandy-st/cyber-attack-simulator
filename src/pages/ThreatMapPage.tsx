import React, { useState } from 'react';
import { Globe, Filter, ShieldAlert, Radio, Activity } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberGlobe } from '../components/visuals/CyberGlobe';

export const ThreatMapPage: React.FC = () => {
  const [filter, setFilter] = useState<string>('ALL');

  const filters = ['ALL', 'SQL Injection', 'XSS', 'Password Attack', 'Phishing', 'Malware', 'Network'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-1 font-mono font-bold text-sm">
            <Globe className="w-5 h-5" />
            <span>GLOBAL_THREAT_MONITOR // THREAT_MAP</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white">
            Interactive Global Threat Map
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            ⚠️ All telemetry data and attack vectors represent SYNTHETIC educational simulations.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 bg-[#050A12] p-3 rounded-xl border border-slate-800 font-mono text-xs">
        <span className="text-slate-400 font-bold mr-2 flex items-center space-x-1">
          <Filter className="w-3.5 h-3.5" />
          <span>CATEGORY FILTER:</span>
        </span>
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded transition-all ${
              filter === f
                ? 'bg-[var(--cyber-dim)] text-[var(--cyber-primary)] border border-[var(--cyber-primary)] font-bold'
                : 'bg-cyber-card text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Interactive Globe Container */}
      <CyberGlobe height={520} />
    </div>
  );
};
