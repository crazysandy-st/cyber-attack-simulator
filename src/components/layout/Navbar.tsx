import React, { useState } from 'react';
import {
  Shield,
  Terminal,
  Search,
  Bell,
  User,
  Menu,
  X,
  ChevronDown,
  Volume2,
  VolumeX,
  Sparkles,
  Database,
  Code,
  Key,
  Globe,
  Network,
  ShieldAlert,
  Lock,
  Cpu,
  FileCheck2,
  Radio
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSound } from '../../context/SoundContext';

interface NavbarProps {
  onOpenTerminal: () => void;
  onOpenAi: () => void;
  onOpenSearch: () => void;
  onOpenNotifications: () => void;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenTerminal,
  onOpenAi,
  onOpenSearch,
  onOpenNotifications,
  onNavigate,
}) => {
  const { user } = useAuth();
  const { soundEnabled, toggleSound } = useSound();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [labsDropdownOpen, setLabsDropdownOpen] = useState(false);

  const labsList = [
    { title: 'SQL Injection Lab', path: '/labs/sql-injection', icon: Database },
    { title: 'XSS Lab', path: '/labs/xss', icon: Code },
    { title: 'Password Security Lab', path: '/labs/password-security', icon: Key },
    { title: 'Packet Flow Lab', path: '/labs/packet-flow', icon: Radio },
    { title: 'Network Topology Lab', path: '/labs/network', icon: Network },
    { title: 'Phishing Awareness Lab', path: '/labs/phishing', icon: ShieldAlert },
    { title: 'CSRF Learning Lab', path: '/labs/csrf', icon: Lock },
    { title: 'Malware Education Lab', path: '/labs/malware', icon: Cpu },
    { title: 'Cryptography Lab', path: '/labs/cryptography', icon: Sparkles },
    { title: 'Security Headers Lab', path: '/labs/security-headers', icon: FileCheck2 },
  ];

  const handleNavClick = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
    setLabsDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => handleNavClick('/')}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-[var(--cyber-dim)] border border-[var(--cyber-primary)] flex items-center justify-center text-[var(--cyber-primary)] shadow-[0_0_15px_var(--cyber-dim)] group-hover:scale-105 transition-transform">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <div className="font-mono font-bold text-base sm:text-lg tracking-wider text-white flex items-center space-x-1">
              <span>CYBER</span>
              <span className="text-[var(--cyber-primary)] text-cyber-glow">ATTACK</span>
            </div>
            <div className="text-[10px] font-mono text-slate-400 tracking-widest -mt-1">SIMULATOR</div>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1 font-mono text-xs font-medium text-slate-300">
          <button onClick={() => handleNavClick('/')} className="px-3 py-2 hover:text-[var(--cyber-primary)] transition-colors">
            Home
          </button>

          {/* Labs Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setLabsDropdownOpen(true)}
            onMouseLeave={() => setLabsDropdownOpen(false)}
          >
            <button
              onClick={() => handleNavClick('/labs')}
              className="px-3 py-2 hover:text-[var(--cyber-primary)] transition-colors flex items-center space-x-1"
            >
              <span>Labs</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {labsDropdownOpen && (
              <div className="absolute top-full left-0 w-64 glass-panel-glow rounded-xl border border-[var(--cyber-primary)]/40 p-2 shadow-2xl space-y-1">
                {labsList.map((lab, idx) => {
                  const Icon = lab.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleNavClick(lab.path)}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-[var(--cyber-dim)] hover:text-[var(--cyber-primary)] flex items-center space-x-2.5 text-xs transition-colors"
                    >
                      <Icon className="w-4 h-4 text-[var(--cyber-primary)]" />
                      <span>{lab.title}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button onClick={() => handleNavClick('/threat-map')} className="px-3 py-2 hover:text-[var(--cyber-primary)] transition-colors">
            Threat Map
          </button>
          <button onClick={() => handleNavClick('/dashboard')} className="px-3 py-2 hover:text-[var(--cyber-primary)] transition-colors">
            Dashboard
          </button>
          <button onClick={() => handleNavClick('/learn')} className="px-3 py-2 hover:text-[var(--cyber-primary)] transition-colors">
            Learn
          </button>
          <button onClick={() => handleNavClick('/quiz')} className="px-3 py-2 hover:text-[var(--cyber-primary)] transition-colors">
            Quiz
          </button>
          <button onClick={() => handleNavClick('/prevention')} className="px-3 py-2 hover:text-[var(--cyber-primary)] transition-colors">
            Prevention
          </button>
          <button onClick={() => handleNavClick('/achievements')} className="px-3 py-2 hover:text-[var(--cyber-primary)] transition-colors">
            Achievements
          </button>
          <button onClick={() => handleNavClick('/leaderboard')} className="px-3 py-2 hover:text-[var(--cyber-primary)] transition-colors">
            Leaderboard
          </button>
        </nav>

        {/* Action Controls & User Menu */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* AI Assistant Launcher */}
          <button
            onClick={onOpenAi}
            title="AI Security Assistant"
            className="p-2 rounded-lg bg-[var(--cyber-dim)] border border-[var(--cyber-primary)]/40 text-[var(--cyber-primary)] hover:bg-[var(--cyber-primary)] hover:text-black transition-colors"
          >
            <Sparkles className="w-4 h-4" />
          </button>

          {/* Interactive Terminal Launcher */}
          <button
            onClick={onOpenTerminal}
            title="Open Interactive CLI Terminal"
            className="p-2 rounded-lg bg-cyber-card border border-slate-700 text-slate-300 hover:border-[var(--cyber-primary)] hover:text-[var(--cyber-primary)] transition-colors"
          >
            <Terminal className="w-4 h-4" />
          </button>

          {/* Global Search */}
          <button
            onClick={onOpenSearch}
            title="Search Platform"
            className="p-2 rounded-lg bg-cyber-card border border-slate-700 text-slate-300 hover:border-[var(--cyber-primary)] hover:text-[var(--cyber-primary)] transition-colors"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            title={soundEnabled ? 'Disable Audio Effects' : 'Enable Audio Effects'}
            className="p-2 rounded-lg bg-cyber-card border border-slate-700 text-slate-300 hover:border-[var(--cyber-primary)] transition-colors"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-[var(--cyber-primary)]" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>

          {/* Notifications */}
          <button
            onClick={onOpenNotifications}
            title="Notifications"
            className="relative p-2 rounded-lg bg-cyber-card border border-slate-700 text-slate-300 hover:border-[var(--cyber-primary)] transition-colors"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[var(--cyber-primary)] animate-ping"></span>
          </button>

          {/* User Profile */}
          <button
            onClick={() => handleNavClick('/profile')}
            className="flex items-center space-x-2 p-1.5 rounded-lg bg-cyber-card border border-slate-700 hover:border-[var(--cyber-primary)] transition-colors"
          >
            <User className="w-4 h-4 text-[var(--cyber-primary)]" />
            <span className="hidden sm:inline font-mono text-xs text-white max-w-[100px] truncate">
              {user?.displayName || 'User'}
            </span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#050A12] border-b border-slate-800 px-4 pt-2 pb-6 space-y-2 font-mono text-sm">
          <button onClick={() => handleNavClick('/')} className="block w-full text-left py-2 text-slate-200">Home</button>
          <button onClick={() => handleNavClick('/labs')} className="block w-full text-left py-2 text-slate-200">Labs & Simulations</button>
          <button onClick={() => handleNavClick('/threat-map')} className="block w-full text-left py-2 text-slate-200">Threat Map</button>
          <button onClick={() => handleNavClick('/dashboard')} className="block w-full text-left py-2 text-slate-200">SOC Dashboard</button>
          <button onClick={() => handleNavClick('/learn')} className="block w-full text-left py-2 text-slate-200">Learn Courses</button>
          <button onClick={() => handleNavClick('/quiz')} className="block w-full text-left py-2 text-slate-200">Assessment Quiz</button>
          <button onClick={() => handleNavClick('/prevention')} className="block w-full text-left py-2 text-slate-200">Prevention Center</button>
          <button onClick={() => handleNavClick('/achievements')} className="block w-full text-left py-2 text-slate-200">Achievements</button>
          <button onClick={() => handleNavClick('/leaderboard')} className="block w-full text-left py-2 text-slate-200">Leaderboard</button>
          <button onClick={() => handleNavClick('/blog')} className="block w-full text-left py-2 text-slate-200">Blog</button>
          <button onClick={() => handleNavClick('/about')} className="block w-full text-left py-2 text-slate-200">About & Ethics</button>
          <button onClick={() => handleNavClick('/settings')} className="block w-full text-left py-2 text-slate-200">Settings</button>
        </div>
      )}
    </header>
  );
};
