import React, { useState } from 'react';
import { FileCheck2, ShieldCheck, ShieldAlert, CheckCircle2, XCircle } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { useGame } from '../context/GameContext';

interface HeaderItem {
  id: string;
  name: string;
  configuredValue: string;
  recommendedValue: string;
  status: 'CONFIGURED' | 'MISSING' | 'WEAK';
  description: string;
}

const INITIAL_HEADERS: HeaderItem[] = [
  { id: '1', name: 'Content-Security-Policy', configuredValue: "script-src 'self' 'unsafe-inline'", recommendedValue: "script-src 'self' https://trusted.cdn.com; object-src 'none';", status: 'WEAK', description: 'Prevents XSS by controlling allowed script resources.' },
  { id: '2', name: 'Strict-Transport-Security (HSTS)', configuredValue: 'max-age=31536000; includeSubDomains', recommendedValue: 'max-age=31536000; includeSubDomains; preload', status: 'CONFIGURED', description: 'Enforces HTTPS connections and prevents SSL stripping.' },
  { id: '3', name: 'X-Content-Type-Options', configuredValue: 'nosniff', recommendedValue: 'nosniff', status: 'CONFIGURED', description: 'Prevents MIME-type sniffing attacks.' },
  { id: '4', name: 'X-Frame-Options', configuredValue: 'NOT CONFIGURED', recommendedValue: 'DENY (or SAMEORIGIN)', status: 'MISSING', description: 'Prevents Clickjacking attacks by disallowing iframe embedding.' },
  { id: '5', name: 'Referrer-Policy', configuredValue: 'NOT CONFIGURED', recommendedValue: 'strict-origin-when-cross-origin', status: 'MISSING', description: 'Controls referrer header information sent with requests.' },
];

export const SecurityHeadersLab: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { completeLab } = useGame();
  const [headers, setHeaders] = useState<HeaderItem[]>(INITIAL_HEADERS);

  const fixAll = () => {
    setHeaders(headers.map(h => ({
      ...h,
      configuredValue: h.recommendedValue,
      status: 'CONFIGURED'
    })));
  };

  const handleFinish = () => {
    completeLab('security-headers', 150);
    onNavigate('/quiz');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)]">
        <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-2 font-mono font-bold text-sm">
          <FileCheck2 className="w-5 h-5" />
          <span>SANDBOXED_LAB // HTTP_HEADERS_AUDIT_V10</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white mb-2">
          HTTP Security Headers Configuration Audit
        </h1>
        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          Audit HTTP response headers (CSP, HSTS, X-Frame-Options, Referrer-Policy, X-Content-Type-Options) to evaluate web server security posture.
        </p>
      </div>

      <CyberCard title="Synthetic Response Header Audit Checklist" icon={<FileCheck2 className="w-5 h-5" />}>
        <div className="space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <span className="text-slate-400 font-bold">5 CRITICAL SECURITY HEADERS EVALUATED</span>
            <CyberButton size="sm" variant="success" onClick={fixAll}>
              AUTO-APPLY HARDENED CONFIGURATION
            </CyberButton>
          </div>

          <div className="space-y-3">
            {headers.map(item => (
              <div key={item.id} className="p-4 rounded-xl bg-cyber-card border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-sm">{item.name}</span>
                  <span className={`px-2.5 py-0.5 rounded font-bold text-[10px] ${
                    item.status === 'CONFIGURED' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : item.status === 'WEAK' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/40' : 'bg-red-500/20 text-red-400 border border-red-500/40'
                  }`}>
                    {item.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                  <div className="p-2 bg-[#020409] rounded">
                    <span className="text-slate-500 block text-[10px]">CURRENT VALUE:</span>
                    <code className="text-slate-300">{item.configuredValue}</code>
                  </div>
                  <div className="p-2 bg-[#020409] rounded">
                    <span className="text-slate-500 block text-[10px]">RECOMMENDED HARDENED VALUE:</span>
                    <code className="text-emerald-400">{item.recommendedValue}</code>
                  </div>
                </div>
                <p className="text-slate-400 text-[11px] pt-1">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </CyberCard>

      <div className="glass-panel p-6 rounded-xl flex items-center justify-between">
        <div>
          <h3 className="font-mono font-bold text-white text-lg">Lab Complete (+150 XP)</h3>
          <p className="text-xs text-slate-400">Take the assessment quiz to test your HTTP header security knowledge.</p>
        </div>
        <CyberButton variant="success" onClick={handleFinish}>
          TAKE ASSESSMENT QUIZ
        </CyberButton>
      </div>
    </div>
  );
};
