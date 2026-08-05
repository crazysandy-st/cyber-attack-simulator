import React from 'react';
import { ShieldCheck, Database, Code, Lock, Key, ShieldAlert, Cpu, Radio, FileCheck2, ArrowRight } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';

export const PREVENTION_TOPICS = [
  { slug: 'sql-injection', title: 'SQL Injection Prevention', category: 'Database Security', icon: Database, desc: 'Parameterized prepared statements, ORM safety, and least privilege access.' },
  { slug: 'xss', title: 'Cross-Site Scripting (XSS) Defense', category: 'Web Security', icon: Code, desc: 'Context-aware encoding, DOMPurify sanitization, and Content Security Policy.' },
  { slug: 'csrf', title: 'CSRF Mitigation Guide', category: 'Web Security', icon: Lock, desc: 'Anti-CSRF tokens, SameSite cookie attributes, and re-authentication.' },
  { slug: 'authentication', title: 'Authentication & Session Hardening', category: 'Auth Security', icon: Key, desc: 'Argon2id password hashing, Multi-Factor Authentication (MFA), and rate limiting.' },
  { slug: 'phishing', title: 'Phishing Awareness & Domain Controls', category: 'Social Engineering', icon: ShieldAlert, desc: 'SPF, DKIM, DMARC email domain authentication and awareness.' },
  { slug: 'malware', title: 'Endpoint Malware Defense', category: 'Endpoint Security', icon: Cpu, desc: 'Endpoint Detection & Response (EDR), Zero Trust, and offline backups.' },
  { slug: 'network', title: 'Network Perimeter Hardening', category: 'Network Security', icon: Radio, desc: 'Firewall rulesets, TLS 1.3 encryption, and micro-segmentation.' },
  { slug: 'api-security', title: 'API Security & OAuth 2.0 Best Practices', category: 'API Security', icon: FileCheck2, desc: 'JWT signature verification, rate limiting, and CORS restrictions.' },
];

export const PreventionPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)]">
        <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-2 font-mono font-bold text-sm">
          <ShieldCheck className="w-5 h-5" />
          <span>PREVENTION_CENTER // HARDENING_GUIDES</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white mb-2">
          Defensive Security & Prevention Center
        </h1>
        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          Comprehensive enterprise defensive guidelines, code hardening principles, and mitigation strategies for web applications, databases, and networks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PREVENTION_TOPICS.map(topic => {
          const Icon = topic.icon;
          return (
            <CyberCard
              key={topic.slug}
              title={topic.title}
              badge={topic.category}
              icon={<Icon className="w-5 h-5" />}
              onClick={() => onNavigate(`/prevention/${topic.slug}`)}
            >
              <div className="space-y-4 font-mono text-xs">
                <p className="text-slate-300 font-sans text-xs line-clamp-2 leading-relaxed">{topic.desc}</p>
                <CyberButton size="sm" className="w-full">
                  READ PREVENTION GUIDE
                </CyberButton>
              </div>
            </CyberCard>
          );
        })}
      </div>
    </div>
  );
};
