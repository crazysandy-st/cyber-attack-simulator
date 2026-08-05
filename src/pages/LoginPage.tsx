import React, { useState } from 'react';
import { Lock, Mail, Key, LogIn, ArrowRight } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { useAuth } from '../context/AuthContext';

export const LoginPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('admin@cyberattack.sim');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await login(email, password);
    setLoading(false);
    onNavigate('/dashboard');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-8 font-sans">
      <div className="text-center font-mono space-y-2">
        <div className="w-12 h-12 rounded-xl bg-[var(--cyber-dim)] border border-[var(--cyber-primary)] flex items-center justify-center text-[var(--cyber-primary)] mx-auto">
          <Lock className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold text-white">SOC TERMINAL LOGIN</h1>
        <p className="text-xs text-slate-400">Access your sandboxed cybersecurity operations dashboard</p>
      </div>

      <CyberCard title="Authentication Portal" icon={<LogIn className="w-5 h-5" />}>
        <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
          <div>
            <label className="block text-slate-400 mb-1">Email Address:</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-cyber-card border border-slate-700 rounded p-2.5 text-white focus:border-[var(--cyber-primary)] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1">Password:</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-cyber-card border border-slate-700 rounded p-2.5 text-white focus:border-[var(--cyber-primary)] focus:outline-none"
            />
          </div>

          <div className="p-2 bg-[#020409] rounded text-[11px] text-slate-400 flex items-center justify-between">
            <span>Admin Demo Account:</span>
            <button
              type="button"
              onClick={() => { setEmail('admin@cyberattack.sim'); setPassword('password123'); }}
              className="text-[var(--cyber-primary)] font-bold underline"
            >
              Fill Admin Credentials
            </button>
          </div>

          <CyberButton type="submit" className="w-full" disabled={loading} icon={<LogIn className="w-4 h-4" />}>
            {loading ? 'AUTHENTICATING...' : 'AUTHENTICATE & ENTER SOC'}
          </CyberButton>

          <div className="text-center pt-2 text-slate-400">
            Don't have an account?{' '}
            <button type="button" onClick={() => onNavigate('/register')} className="text-[var(--cyber-primary)] underline">
              Register New Account
            </button>
          </div>
        </form>
      </CyberCard>
    </div>
  );
};
