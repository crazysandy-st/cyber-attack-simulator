import React, { useState } from 'react';
import { Play, Database, Code, Key, Radio, Network, ShieldAlert, Lock, Cpu, Sparkles, FileCheck2, Filter, Search } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { useGame } from '../context/GameContext';
import { LabInfo } from '../types/lab';

export const LABS_REGISTRY: LabInfo[] = [
  { id: 'sql-injection', slug: 'sql-injection', title: 'SQL Injection Lab', category: 'Web Security', difficulty: 'BEGINNER', estimatedMinutes: 15, xpReward: 200, shortDescription: 'Parameterized query AST flow & authentication bypass visual sandbox.', fullDescription: '', iconName: 'Database' },
  { id: 'xss', slug: 'xss', title: 'Cross-Site Scripting (XSS)', category: 'Web Security', difficulty: 'BEGINNER', estimatedMinutes: 15, xpReward: 200, shortDescription: 'Reflected/DOM XSS sandbox & DOMPurify output encoding defense.', fullDescription: '', iconName: 'Code' },
  { id: 'password-security', slug: 'password-security', title: 'Password Security & Entropy', category: 'Authentication', difficulty: 'BEGINNER', estimatedMinutes: 10, xpReward: 150, shortDescription: 'Entropy analyzer, dictionary pattern calculator & Argon2 mechanics.', fullDescription: '', iconName: 'Key' },
  { id: 'packet-flow', slug: 'packet-flow', title: 'Packet Flow Inspector', category: 'Networking', difficulty: 'INTERMEDIATE', estimatedMinutes: 20, xpReward: 150, shortDescription: 'TCP/IP animated network flow & MITM eavesdropping encryption defense.', fullDescription: '', iconName: 'Radio' },
  { id: 'network', slug: 'network', title: 'Network Topology & Ports', category: 'Networking', difficulty: 'INTERMEDIATE', estimatedMinutes: 15, xpReward: 150, shortDescription: 'Interactive node map inspecting service exposure on ports 80, 443, 22, 53.', fullDescription: '', iconName: 'Network' },
  { id: 'phishing', slug: 'phishing', title: 'Phishing Awareness Lab', category: 'Security Awareness', difficulty: 'BEGINNER', estimatedMinutes: 10, xpReward: 150, shortDescription: 'Spoofed header inspection & email phishing domain detection challenge.', fullDescription: '', iconName: 'ShieldAlert' },
  { id: 'csrf', slug: 'csrf', title: 'CSRF Learning Lab', category: 'Web Security', difficulty: 'INTERMEDIATE', estimatedMinutes: 15, xpReward: 150, shortDescription: 'Cross-Site Request Forgery tokens & SameSite cookie mechanics.', fullDescription: '', iconName: 'Lock' },
  { id: 'malware', slug: 'malware', title: 'Malware Education Lab', category: 'Endpoint Defense', difficulty: 'BEGINNER', estimatedMinutes: 15, xpReward: 150, shortDescription: 'Virus, Worm, Trojan, Ransomware, Botnet taxonomy.', fullDescription: '', iconName: 'Cpu' },
  { id: 'cryptography', slug: 'cryptography', title: 'Cryptography Playground', category: 'Cryptography', difficulty: 'INTERMEDIATE', estimatedMinutes: 20, xpReward: 150, shortDescription: 'AES, RSA, Caesar cipher & SHA-256 visual hashing.', fullDescription: '', iconName: 'Sparkles' },
  { id: 'security-headers', slug: 'security-headers', title: 'Security Headers Lab', category: 'Web Security', difficulty: 'BEGINNER', estimatedMinutes: 10, xpReward: 150, shortDescription: 'CSP, HSTS, X-Frame-Options config audit.', fullDescription: '', iconName: 'FileCheck2' },
];

export const LabsPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { completedLabs } = useGame();
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('ALL');

  const categories = ['ALL', 'Web Security', 'Authentication', 'Networking', 'Security Awareness', 'Endpoint Defense', 'Cryptography'];

  const filtered = LABS_REGISTRY.filter(lab => {
    const matchesSearch = lab.title.toLowerCase().includes(search.toLowerCase()) || lab.shortDescription.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCat === 'ALL' || lab.category === selectedCat;
    return matchesSearch && matchesCat;
  });

  const getIcon = (name: string) => {
    switch (name) {
      case 'Database': return Database;
      case 'Code': return Code;
      case 'Key': return Key;
      case 'Radio': return Radio;
      case 'Network': return Network;
      case 'ShieldAlert': return ShieldAlert;
      case 'Lock': return Lock;
      case 'Cpu': return Cpu;
      case 'Sparkles': return Sparkles;
      default: return FileCheck2;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)]">
        <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-2 font-mono font-bold text-sm">
          <Play className="w-5 h-5" />
          <span>SANDBOXED_SIMULATION_LABS // CATALOG</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white mb-2">
          Interactive Security Learning Labs (10 Modules)
        </h1>
        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          Master attack vectors and defensive countermeasures through hands-on, sandboxed simulations.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#050A12] p-4 rounded-xl border border-slate-800 font-mono text-xs">
        <div className="flex items-center space-x-2 w-full md:w-auto overflow-x-auto">
          <Filter className="w-4 h-4 text-[var(--cyber-primary)]" />
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3 py-1.5 rounded transition-all whitespace-nowrap ${
                selectedCat === cat
                  ? 'bg-[var(--cyber-dim)] text-[var(--cyber-primary)] border border-[var(--cyber-primary)] font-bold'
                  : 'bg-cyber-card text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search labs..."
            className="w-full bg-cyber-card border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-white font-mono text-xs focus:border-[var(--cyber-primary)] focus:outline-none"
          />
        </div>
      </div>

      {/* Labs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(lab => {
          const Icon = getIcon(lab.iconName);
          const isCompleted = completedLabs.includes(lab.id);
          return (
            <CyberCard
              key={lab.id}
              title={lab.title}
              icon={<Icon className="w-5 h-5" />}
              badge={isCompleted ? 'COMPLETED ✓' : lab.difficulty}
              onClick={() => onNavigate(`/labs/${lab.slug}`)}
            >
              <div className="space-y-4 font-mono text-xs">
                <p className="text-slate-300 font-sans text-xs line-clamp-2 leading-relaxed">{lab.shortDescription}</p>
                <div className="flex items-center justify-between text-slate-400 pt-2 border-t border-slate-800/80">
                  <span>Est: {lab.estimatedMinutes} min</span>
                  <span className="text-[var(--cyber-primary)] font-bold">+{lab.xpReward} XP</span>
                </div>
                <CyberButton size="sm" variant={isCompleted ? 'success' : 'primary'} className="w-full">
                  {isCompleted ? 'REVIEW LAB SIMULATION' : 'LAUNCH LAB SIMULATION'}
                </CyberButton>
              </div>
            </CyberCard>
          );
        })}
      </div>
    </div>
  );
};
