import React, { useState } from 'react';
import { Search, X, Shield, BookOpen, FileText, Play } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

const SEARCH_INDEX = [
  { title: 'SQL Injection Lab', type: 'Lab', path: '/labs/sql-injection', desc: 'Parameterized query AST flow & authentication bypass visual sandbox' },
  { title: 'XSS Lab (Cross-Site Scripting)', type: 'Lab', path: '/labs/xss', desc: 'Reflected/DOM XSS sandbox & DOMPurify output encoding' },
  { title: 'Password Security & Entropy Lab', type: 'Lab', path: '/labs/password-security', desc: 'Password strength analyzer, pattern dictionary, Argon2 hashing' },
  { title: 'Packet Flow Inspector Lab', type: 'Lab', path: '/labs/packet-flow', desc: 'TCP/IP animated network flow & MITM eavesdropping defense' },
  { title: 'Network Topology & Ports Lab', type: 'Lab', path: '/labs/network', desc: 'Services & exposure analysis (HTTP, HTTPS, SSH, DNS, DB)' },
  { title: 'Phishing Awareness Lab', type: 'Lab', path: '/labs/phishing', desc: 'Spoofed header inspection & email phishing detection challenge' },
  { title: 'CSRF Protection Lab', type: 'Lab', path: '/labs/csrf', desc: 'Cross-Site Request Forgery tokens & SameSite cookies' },
  { title: 'Malware Education Lab', type: 'Lab', path: '/labs/malware', desc: 'Virus, Worm, Trojan, Ransomware, Botnet taxonomy' },
  { title: 'Cryptography Playground', type: 'Lab', path: '/labs/cryptography', desc: 'AES, RSA, Caesar cipher & SHA-256 visual hashing' },
  { title: 'Security Headers Lab', type: 'Lab', path: '/labs/security-headers', desc: 'CSP, HSTS, X-Frame-Options config audit' },
  { title: 'Web Security Defense Course', type: 'Course', path: '/learn', desc: 'Complete web application security fundamentals course' },
  { title: 'SQL Injection Prevention Guide', type: 'Prevention', path: '/prevention/sql-injection', desc: 'Secure parameterization & ORM safety principles' },
  { title: 'XSS Prevention Guide', type: 'Prevention', path: '/prevention/xss', desc: 'Context-aware encoding & CSP policy implementation' },
  { title: 'Interactive Threat Map', type: 'Feature', path: '/threat-map', desc: 'Real-time global synthetic attack arc visualization' },
  { title: 'SOC Security Operations Dashboard', type: 'Feature', path: '/dashboard', desc: 'Live event stream, metrics, and risk charts' },
];

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const results = SEARCH_INDEX.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.desc.toLowerCase().includes(query.toLowerCase()) ||
    item.type.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 p-4 bg-black/80 backdrop-blur-md">
      <div className="w-full max-w-xl glass-panel-glow rounded-xl border border-[var(--cyber-primary)] shadow-2xl overflow-hidden">
        {/* Search Bar */}
        <div className="flex items-center px-4 py-3 bg-[#050A12] border-b border-slate-800 space-x-3">
          <Search className="w-5 h-5 text-[var(--cyber-primary)]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search labs, courses, prevention guides, security concepts..."
            className="flex-1 bg-transparent font-mono text-sm text-white focus:outline-none placeholder-slate-500"
          />
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results list */}
        <div className="max-h-96 overflow-y-auto p-3 space-y-2 bg-[#020409]/90">
          {results.length === 0 ? (
            <div className="p-6 text-center text-slate-500 font-mono text-sm">
              No matching security modules found for "{query}".
            </div>
          ) : (
            results.map((res, idx) => (
              <div
                key={idx}
                onClick={() => {
                  onNavigate(res.path);
                  onClose();
                }}
                className="p-3 rounded-lg bg-cyber-card border border-slate-800 hover:border-[var(--cyber-primary)] hover:bg-[var(--cyber-dim)] cursor-pointer transition-all flex items-start justify-between"
              >
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-mono font-bold text-sm text-white">{res.title}</span>
                    <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-slate-800 text-[var(--cyber-primary)] border border-slate-700">
                      {res.type}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{res.desc}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
