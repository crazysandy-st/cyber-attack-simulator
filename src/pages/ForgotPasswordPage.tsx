import React, { useState } from 'react';
import { KeyRound, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';

export const ForgotPasswordPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-8 font-sans">
      <div className="text-center font-mono space-y-2">
        <div className="w-12 h-12 rounded-xl bg-[var(--cyber-dim)] border border-[var(--cyber-primary)] flex items-center justify-center text-[var(--cyber-primary)] mx-auto">
          <KeyRound className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold text-white">RECOVER SECURITY ACCOUNT</h1>
        <p className="text-xs text-slate-400">Request a password reset link for your account</p>
      </div>

      <CyberCard title="Password Recovery Portal" icon={<KeyRound className="w-5 h-5" />}>
        {submitted ? (
          <div className="p-6 rounded-xl bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 font-mono text-xs text-center space-y-3">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
            <div className="font-bold text-sm">RECOVERY LINK TRANSMITTED</div>
            <p className="text-slate-300 font-sans">
              If an account associated with <span className="text-[var(--cyber-primary)]">{email}</span> exists, password reset instructions have been sent.
            </p>
            <CyberButton onClick={() => onNavigate('/reset-password')}>
              PROCEED TO RESET PASSWORD
            </CyberButton>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
            <div>
              <label className="block text-slate-400 mb-1">Registered Email Address:</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@cyberattack.sim"
                className="w-full bg-cyber-card border border-slate-700 rounded p-2.5 text-white focus:border-[var(--cyber-primary)] focus:outline-none"
              />
            </div>

            <CyberButton type="submit" className="w-full" icon={<ArrowRight className="w-4 h-4" />}>
              TRANSMIT RECOVERY LINK
            </CyberButton>

            <div className="text-center pt-2 text-slate-400">
              Remembered your password?{' '}
              <button type="button" onClick={() => onNavigate('/login')} className="text-[var(--cyber-primary)] underline">
                Return to Login
              </button>
            </div>
          </form>
        )}
      </CyberCard>
    </div>
  );
};
