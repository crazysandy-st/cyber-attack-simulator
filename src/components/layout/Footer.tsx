import React from 'react';
import { Shield, Lock } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#050A12] border-t border-slate-800/80 pt-12 pb-8 text-slate-400 font-sans relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Column 1: Brand & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('/')}>
              <div className="w-8 h-8 rounded-lg bg-[var(--cyber-dim)] border border-[var(--cyber-primary)] flex items-center justify-center text-[var(--cyber-primary)]">
                <Shield className="w-5 h-5" />
              </div>
              <span className="font-mono font-bold text-white text-lg">CYBER ATTACK SIMULATOR</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              "Learn. Simulate. Defend."<br />
              "Understand the Attack. Master the Defense."
            </p>
            <div className="flex items-center space-x-2 text-xs font-mono text-[var(--cyber-primary)]">
              <Lock className="w-3.5 h-3.5" />
              <span>100% Educational & Sandboxed Environment</span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="font-mono font-bold text-white text-sm mb-4">PLATFORM LABS</h4>
            <ul className="space-y-2 text-xs font-mono">
              <li><button onClick={() => onNavigate('/labs/sql-injection')} className="hover:text-[var(--cyber-primary)]">SQL Injection Lab</button></li>
              <li><button onClick={() => onNavigate('/labs/xss')} className="hover:text-[var(--cyber-primary)]">XSS Protection Lab</button></li>
              <li><button onClick={() => onNavigate('/labs/password-security')} className="hover:text-[var(--cyber-primary)]">Password Security</button></li>
              <li><button onClick={() => onNavigate('/labs/packet-flow')} className="hover:text-[var(--cyber-primary)]">Packet Flow Inspector</button></li>
              <li><button onClick={() => onNavigate('/labs/phishing')} className="hover:text-[var(--cyber-primary)]">Phishing Detector</button></li>
            </ul>
          </div>

          {/* Column 3: Defensive Resources */}
          <div>
            <h4 className="font-mono font-bold text-white text-sm mb-4">RESOURCES & LEARNING</h4>
            <ul className="space-y-2 text-xs font-mono">
              <li><button onClick={() => onNavigate('/learn')} className="hover:text-[var(--cyber-primary)]">Course Modules</button></li>
              <li><button onClick={() => onNavigate('/prevention')} className="hover:text-[var(--cyber-primary)]">Prevention Center</button></li>
              <li><button onClick={() => onNavigate('/quiz')} className="hover:text-[var(--cyber-primary)]">Knowledge Assessment</button></li>
              <li><button onClick={() => onNavigate('/certificates')} className="hover:text-[var(--cyber-primary)]">Certificates</button></li>
              <li><button onClick={() => onNavigate('/blog')} className="hover:text-[var(--cyber-primary)]">Cyber Security Blog</button></li>
            </ul>
          </div>

          {/* Column 4: Ethics & Compliance */}
          <div>
            <h4 className="font-mono font-bold text-white text-sm mb-4">ETHICS & POLICY</h4>
            <ul className="space-y-2 text-xs font-mono">
              <li><button onClick={() => onNavigate('/responsible-use')} className="hover:text-[var(--cyber-primary)]">Responsible Use Policy</button></li>
              <li><button onClick={() => onNavigate('/about')} className="hover:text-[var(--cyber-primary)]">About the Platform</button></li>
              <li><button onClick={() => onNavigate('/contact')} className="hover:text-[var(--cyber-primary)]">Contact & Feedback</button></li>
              <li><button onClick={() => onNavigate('/settings')} className="hover:text-[var(--cyber-primary)]">Appearance & Settings</button></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-mono">
          <p>© 2026 CYBER ATTACK SIMULATOR. Designed for Educational & Security Training Purposes Only.</p>
          <p className="mt-2 sm:mt-0">All Simulations Operate Locally & Sandboxed.</p>
        </div>
      </div>
    </footer>
  );
};
