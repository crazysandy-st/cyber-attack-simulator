import React from 'react';
import { ShieldAlert, CheckCircle2 } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';

export const ResponsibleUsePage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-red-500/50">
        <div className="flex items-center space-x-3 text-red-400 mb-2 font-mono font-bold text-sm">
          <ShieldAlert className="w-5 h-5" />
          <span>ETHICS // RESPONSIBLE_USE_POLICY</span>
        </div>
        <h1 className="text-3xl font-mono font-extrabold text-white mb-2">
          Responsible Use & Cybersecurity Ethics Policy
        </h1>
      </div>

      <CyberCard title="Mandatory Security Boundaries & Authorization Rules" icon={<ShieldAlert className="w-5 h-5" />}>
        <div className="space-y-4 font-mono text-xs text-slate-300 leading-relaxed">
          <div className="p-4 bg-[#020409] rounded-xl border border-slate-800">
            <strong className="text-red-400 block mb-1">1. Educational Scope Exclusivity</strong>
            All security simulation tools, query visualizers, and payload sandbox engines provided within Cyber Attack Simulator are strictly intended for authorized educational learning, defensive engineering, and skill assessment.
          </div>

          <div className="p-4 bg-[#020409] rounded-xl border border-slate-800">
            <strong className="text-red-400 block mb-1">2. Prohibition of Unauthorized Scanning / Exploitation</strong>
            Users must NEVER attempt to use security knowledge or tools against third-party systems, networks, or servers without prior explicit written authorization from system owners.
          </div>
        </div>
      </CyberCard>
    </div>
  );
};
