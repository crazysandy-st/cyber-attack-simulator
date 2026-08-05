import React from 'react';
import { ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { PREVENTION_TOPICS } from './PreventionPage';

export const PreventionDetailPage: React.FC<{ slug?: string; onNavigate: (path: string) => void }> = ({ slug = 'sql-injection', onNavigate }) => {
  const topic = PREVENTION_TOPICS.find(t => t.slug === slug) || PREVENTION_TOPICS[0];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)]">
        <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-2 font-mono font-bold text-sm">
          <ShieldCheck className="w-5 h-5" />
          <span>PREVENTION_GUIDE // {topic.category.toUpperCase()}</span>
        </div>
        <h1 className="text-3xl font-mono font-extrabold text-white mb-2">{topic.title}</h1>
        <p className="text-slate-300 text-sm">{topic.desc}</p>
      </div>

      <CyberCard title="Hardened Security Implementation Rules" icon={<ShieldCheck className="w-5 h-5" />}>
        <div className="space-y-4 font-mono text-xs text-slate-200">
          <div className="p-4 bg-[#020409] rounded-xl border border-slate-800 space-y-2">
            <span className="text-[var(--cyber-primary)] font-bold block text-sm">RULE 1: USE PARAMETERIZED QUERIES / PREPARED STATEMENTS</span>
            <p className="font-sans text-xs text-slate-300">
              Never concatenate user input string variables into SQL strings. Bind variables using positional placeholders (`?` or `$1`).
            </p>
          </div>

          <div className="p-4 bg-[#020409] rounded-xl border border-slate-800 space-y-2">
            <span className="text-[var(--cyber-primary)] font-bold block text-sm">RULE 2: ENFORCE PRINCIPLE OF LEAST PRIVILEGE</span>
            <p className="font-sans text-xs text-slate-300">
              Application database service accounts should only have permissions required for their task (e.g. `SELECT`, `INSERT`, `UPDATE`). Revoke admin schema drop permissions.
            </p>
          </div>

          <div className="pt-4">
            <CyberButton onClick={() => onNavigate(`/labs/${slug}`)}>
              TEST IN HANDS-ON SANDBOXED LAB
            </CyberButton>
          </div>
        </div>
      </CyberCard>
    </div>
  );
};
