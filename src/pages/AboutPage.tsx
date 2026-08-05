import React from 'react';
import { Shield, Lock, Award, CheckCircle2 } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)] space-y-4">
        <div className="flex items-center space-x-3 text-[var(--cyber-primary)] font-mono font-bold text-sm">
          <Shield className="w-5 h-5" />
          <span>ABOUT_PLATFORM // MISSION</span>
        </div>
        <h1 className="text-3xl font-mono font-extrabold text-white">About Cyber Attack Simulator</h1>
        <p className="text-slate-300 text-sm leading-relaxed max-w-3xl">
          Cyber Attack Simulator ("Learn. Simulate. Defend.") is a premium, sandboxed cybersecurity education platform built to empower students, developers, and security enthusiasts to understand common cyber attacks through safe, visual, interactive simulations.
        </p>
      </div>

      <CyberCard title="Core Mission & Educational Principles" icon={<Lock className="w-5 h-5" />}>
        <div className="space-y-4 text-xs font-mono text-slate-300 leading-relaxed">
          <div className="p-4 bg-[#020409] rounded-xl border border-slate-800">
            <strong className="text-[var(--cyber-primary)] block mb-1">1. 100% Sandboxed & Safe Operations</strong>
            All attack visualizations run strictly against mock data and client-side sandboxes. No real targets are scanned or compromised.
          </div>

          <div className="p-4 bg-[#020409] rounded-xl border border-slate-800">
            <strong className="text-[var(--cyber-primary)] block mb-1">2. Defensive Engineering Focus</strong>
            Every offensive attack visualization is paired directly with hardened code examples (e.g. Parameterized Queries, DOMPurify, CSP, Argon2id).
          </div>
        </div>
      </CyberCard>
    </div>
  );
};
