import React, { useState } from 'react';
import { User, Mail, Lock, ShieldCheck } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { useAuth } from '../context/AuthContext';

export const RegisterPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { register } = useAuth();
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) return;
    await register(displayName, email, password);
    onNavigate('/dashboard');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-8 font-sans">
      <div className="text-center font-mono space-y-2">
        <div className="w-12 h-12 rounded-xl bg-[var(--cyber-dim)] border border-[var(--cyber-primary)] flex items-center justify-center text-[var(--cyber-primary)] mx-auto">
          <User className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold text-white">RECRUIT REGISTRATION</h1>
        <p className="text-xs text-slate-400">Join the Cyber Attack Simulator learning platform</p>
      </div>

      <CyberCard title="Create Account" icon={<User className="w-5 h-5" />}>
        <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
          <div>
            <label className="block text-slate-400 mb-1">Display Name:</label>
            <input
              type="text"
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full bg-cyber-card border border-slate-700 rounded p-2.5 text-white focus:border-[var(--cyber-primary)] focus:outline-none"
            />
          </div>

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

          <div>
            <label className="block text-slate-400 mb-1">Confirm Password:</label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-cyber-card border border-slate-700 rounded p-2.5 text-white focus:border-[var(--cyber-primary)] focus:outline-none"
            />
          </div>

          <CyberButton type="submit" className="w-full" icon={<ShieldCheck className="w-4 h-4" />}>
            CREATE SECURITY ACCOUNT
          </CyberButton>
        </form>
      </CyberCard>
    </div>
  );
};
