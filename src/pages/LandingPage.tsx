import React, { useState, useEffect } from 'react';
import { Shield, Play, BookOpen, Activity, Terminal, ArrowRight, Zap, Database, Code, Key, Radio, Network, ShieldAlert, Cpu, Award } from 'lucide-react';
import { CyberButton } from '../components/common/CyberButton';
import { CyberCard } from '../components/common/CyberCard';
import { HeroTerminal } from '../components/visuals/HeroTerminal';
import { CyberGlobe } from '../components/visuals/CyberGlobe';

interface LandingPageProps {
  onNavigate: (path: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const [initializing, setInitializing] = useState(true);
  const [bootStep, setBootStep] = useState(0);

  const bootMessages = [
    'INITIALIZING SECURITY LAB...',
    'Loading security modules...',
    'Connecting simulation engine...',
    'Checking sandbox boundaries...',
    'SYSTEM READY.'
  ];

  useEffect(() => {
    if (bootStep < bootMessages.length) {
      const timer = setTimeout(() => setBootStep(b => b + 1), 250);
      return () => clearTimeout(timer);
    } else {
      const finishTimer = setTimeout(() => setInitializing(false), 300);
      return () => clearTimeout(finishTimer);
    }
  }, [bootStep]);

  if (initializing) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center font-mono space-y-4 text-center px-4">
        <div className="w-16 h-16 rounded-2xl bg-[var(--cyber-dim)] border border-[var(--cyber-primary)] flex items-center justify-center text-[var(--cyber-primary)] shadow-[0_0_25px_var(--cyber-glow)] animate-pulse">
          <Shield className="w-10 h-10" />
        </div>
        <div className="text-xl font-bold text-white tracking-widest">
          {bootMessages[Math.min(bootStep, bootMessages.length - 1)]}
        </div>
        <div className="w-64 h-2 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--cyber-primary)] transition-all duration-300 shadow-[0_0_10px_var(--cyber-primary)]"
            style={{ width: `${((bootStep + 1) / bootMessages.length) * 100}%` }}
          ></div>
        </div>
      </div>
    );
  }

  const featuredLabs = [
    { title: 'SQL Injection Lab', path: '/labs/sql-injection', category: 'Web Security', diff: 'BEGINNER', time: '15 min', xp: 200, icon: Database, desc: 'Parameterized query AST flow & authentication bypass visual sandbox.' },
    { title: 'Cross-Site Scripting (XSS)', path: '/labs/xss', category: 'Web Security', diff: 'BEGINNER', time: '15 min', xp: 200, icon: Code, desc: 'Reflected/DOM XSS sandbox & DOMPurify output encoding defense.' },
    { title: 'Password Security & Entropy', path: '/labs/password-security', category: 'Authentication', diff: 'BEGINNER', time: '10 min', xp: 150, icon: Key, desc: 'Entropy analyzer, dictionary pattern calculator & Argon2 mechanics.' },
    { title: 'Packet Flow Inspector', path: '/labs/packet-flow', category: 'Networking', diff: 'INTERMEDIATE', time: '20 min', xp: 150, icon: Radio, desc: 'TCP/IP animated network flow & MITM eavesdropping encryption defense.' },
    { title: 'Network Topology & Ports', path: '/labs/network', category: 'Networking', diff: 'INTERMEDIATE', time: '15 min', xp: 150, icon: Network, desc: 'Interactive node map inspecting service exposure on ports 80, 443, 22, 53.' },
    { title: 'Phishing Awareness Lab', path: '/labs/phishing', category: 'Security Awareness', diff: 'BEGINNER', time: '10 min', xp: 150, icon: ShieldAlert, desc: 'Spoofed header inspection & email phishing domain detection challenge.' },
  ];

  return (
    <div className="space-y-16 py-8 font-sans">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[var(--cyber-dim)] border border-[var(--cyber-primary)]/40 text-[var(--cyber-primary)] font-mono text-xs font-semibold">
              <Zap className="w-3.5 h-3.5" />
              <span>100% SAFE EDUCATIONAL SANDBOX PLATFORM</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-mono font-extrabold text-white tracking-tight leading-tight">
              CYBER ATTACK <br />
              <span className="text-[var(--cyber-primary)] text-cyber-glow">SIMULATOR</span>
            </h1>

            <p className="text-lg font-mono text-[var(--cyber-primary)] font-bold">
              Learn. Simulate. Defend.
            </p>

            <p className="text-slate-300 text-base leading-relaxed max-w-xl">
              Explore how cyber attacks work through safe, interactive simulations and learn the techniques security professionals use to defend against them.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <CyberButton size="lg" onClick={() => onNavigate('/labs')} icon={<Play className="w-5 h-5" />}>
                LAUNCH CYBER LAB
              </CyberButton>

              <CyberButton size="lg" variant="secondary" onClick={() => onNavigate('/learn')} icon={<BookOpen className="w-5 h-5" />}>
                EXPLORE MODULES
              </CyberButton>

              <CyberButton size="lg" variant="outline" onClick={() => onNavigate('/dashboard')} icon={<Activity className="w-5 h-5" />}>
                VIEW DASHBOARD
              </CyberButton>
            </div>
          </div>

          <div className="flex justify-center">
            <HeroTerminal />
          </div>
        </div>
      </section>

      {/* Cyber Threat Globe Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CyberGlobe height={420} />
      </section>

      {/* Featured Labs Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-800 pb-4">
          <div>
            <div className="font-mono text-xs font-bold text-[var(--cyber-primary)] mb-1">INTERACTIVE LEARNING LABS</div>
            <h2 className="text-2xl sm:text-3xl font-mono font-extrabold text-white">Featured Security Simulations</h2>
          </div>
          <button
            onClick={() => onNavigate('/labs')}
            className="mt-3 md:mt-0 font-mono text-xs text-[var(--cyber-primary)] hover:underline flex items-center space-x-1"
          >
            <span>View All 10 Labs</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredLabs.map((lab, idx) => {
            const Icon = lab.icon;
            return (
              <CyberCard
                key={idx}
                title={lab.title}
                icon={<Icon className="w-5 h-5" />}
                badge={lab.diff}
                onClick={() => onNavigate(lab.path)}
              >
                <div className="space-y-4 font-mono text-xs">
                  <p className="text-slate-300 font-sans text-xs line-clamp-2 leading-relaxed">{lab.desc}</p>
                  <div className="flex items-center justify-between text-slate-400 pt-2 border-t border-slate-800/80">
                    <span>Est: {lab.time}</span>
                    <span className="text-[var(--cyber-primary)] font-bold">+{lab.xp} XP</span>
                  </div>
                  <CyberButton size="sm" className="w-full">
                    LAUNCH LAB SIMULATION
                  </CyberButton>
                </div>
              </CyberCard>
            );
          })}
        </div>
      </section>

      {/* Platform Statistics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel-glow rounded-2xl p-8 border border-[var(--cyber-primary)]/40 grid grid-cols-2 md:grid-cols-4 gap-6 text-center font-mono">
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-[var(--cyber-primary)] text-cyber-glow">10</div>
            <div className="text-xs text-slate-400 mt-1">SANDBOXED LABS</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-[#00FF66]">100%</div>
            <div className="text-xs text-slate-400 mt-1">SAFE MOCK SIMULATIONS</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-[#00FFFF]">10</div>
            <div className="text-xs text-slate-400 mt-1">BADGES & ACHIEVEMENTS</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-amber-400">7</div>
            <div className="text-xs text-slate-400 mt-1">SECURITY PROGRESSION LEVELS</div>
          </div>
        </div>
      </section>
    </div>
  );
};
