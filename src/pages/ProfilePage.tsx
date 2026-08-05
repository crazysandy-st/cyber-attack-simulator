import React, { useState } from 'react';
import { User, Award, ShieldCheck, Settings, LogOut } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { useAuth } from '../context/AuthContext';
import { useGame } from '../context/GameContext';

export const ProfilePage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { user, logout, updateProfile } = useAuth();
  const { xp, level, levelTitle, completedLabs } = useGame();

  const [bio, setBio] = useState(user?.bio || '');
  const [editing, setEditing] = useState(false);

  const handleSaveBio = () => {
    updateProfile({ bio });
    setEditing(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full bg-[var(--cyber-dim)] border-2 border-[var(--cyber-primary)] flex items-center justify-center text-[var(--cyber-primary)] font-bold text-xl">
            {user?.displayName.substring(0, 2).toUpperCase() || 'US'}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-mono font-extrabold text-white">{user?.displayName}</h1>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-purple-500/20 text-purple-300 border border-purple-500/40">
                {user?.role}
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono mt-1">{user?.email}</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <CyberButton variant="outline" size="sm" onClick={() => onNavigate('/settings')} icon={<Settings className="w-4 h-4" />}>
            SETTINGS
          </CyberButton>
          <CyberButton variant="danger" size="sm" onClick={() => { logout(); onNavigate('/'); }} icon={<LogOut className="w-4 h-4" />}>
            LOGOUT
          </CyberButton>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <CyberCard title="Level & Progression" icon={<Award className="w-5 h-5" />}>
          <div className="space-y-3 font-mono text-xs">
            <div className="text-slate-400">CURRENT STATUS:</div>
            <div className="text-lg font-bold text-[var(--cyber-primary)]">Level {level} ({levelTitle})</div>
            <div className="text-slate-400">TOTAL EARNED XP: <span className="text-white font-bold">{xp} XP</span></div>
          </div>
        </CyberCard>

        <CyberCard title="Completed Labs" icon={<ShieldCheck className="w-5 h-5" />}>
          <div className="space-y-3 font-mono text-xs">
            <div className="text-slate-400">LABS MASTERED:</div>
            <div className="text-2xl font-bold text-emerald-400">{completedLabs.length} / 10</div>
          </div>
        </CyberCard>

        <CyberCard title="User Bio" icon={<User className="w-5 h-5" />}>
          <div className="space-y-3 font-mono text-xs">
            {editing ? (
              <div className="space-y-2">
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full bg-cyber-card border border-slate-700 rounded p-2 text-white font-sans text-xs focus:outline-none"
                />
                <CyberButton size="sm" onClick={handleSaveBio}>SAVE BIO</CyberButton>
              </div>
            ) : (
              <div>
                <p className="text-slate-300 font-sans text-xs">{user?.bio || 'No bio provided.'}</p>
                <button onClick={() => setEditing(true)} className="text-[var(--cyber-primary)] underline mt-2">
                  Edit Bio
                </button>
              </div>
            )}
          </div>
        </CyberCard>
      </div>
    </div>
  );
};
