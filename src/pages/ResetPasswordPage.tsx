import React, { useState } from 'react';
import { Lock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';

export const ResetPasswordPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resetDone, setResetDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) return;
    setResetDone(true);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-8 font-sans">
      <div className="text-center font-mono space-y-2">
        <div className="w-12 h-12 rounded-xl bg-[var(--cyber-dim)] border border-[var(--cyber-primary)] flex items-center justify-center text-[var(--cyber-primary)] mx-auto">
          <Lock className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold text-white">RESET PASSWORD</h1>
        <p className="text-xs text-slate-400">Set a new secure password for your security account</p>
      </div>

      <CyberCard title="Password Reset Form" icon={<Lock className="w-5 h-5" />}>
        {resetDone ? (
          <div className="p-6 rounded-xl bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 font-mono text-xs text-center space-y-3">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
            <div className="font-bold text-sm">PASSWORD SUCCESSFULLY RESET</div>
            <p className="text-slate-300 font-sans">Your password has been updated. You can now log in.</p>
            <CyberButton onClick={() => onNavigate('/login')}>
              LOG IN WITH NEW PASSWORD
            </CyberButton>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
            <div>
              <label className="block text-slate-400 mb-1">New Password:</label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full bg-cyber-card border border-slate-700 rounded p-2.5 text-white focus:border-[var(--cyber-primary)] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Confirm New Password:</label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-cyber-card border border-slate-700 rounded p-2.5 text-white focus:border-[var(--cyber-primary)] focus:outline-none"
              />
            </div>

            <CyberButton type="submit" className="w-full" icon={<ShieldCheck className="w-4 h-4" />}>
              UPDATE SECURITY PASSWORD
            </CyberButton>
          </form>
        )}
      </CyberCard>
    </div>
  );
};
