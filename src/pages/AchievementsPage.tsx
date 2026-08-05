import React from 'react';
import { Award, Terminal, Play, Database, Code, Key, Globe, ShieldAlert, Zap, ShieldCheck } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { useGame } from '../context/GameContext';

export const AchievementsPage: React.FC = () => {
  const { xp, level, levelTitle, achievements } = useGame();

  const getIcon = (name: string) => {
    switch (name) {
      case 'Terminal': return Terminal;
      case 'Play': return Play;
      case 'Database': return Database;
      case 'Code': return Code;
      case 'Key': return Key;
      case 'Globe': return Globe;
      case 'ShieldAlert': return ShieldAlert;
      case 'Award': return Award;
      case 'Zap': return Zap;
      default: return ShieldCheck;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-1 font-mono font-bold text-sm">
            <Award className="w-5 h-5" />
            <span>PROGRESSION_SYSTEM // BADGES</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white">
            Badges & Achievements
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Earn XP and unlock security badges by completing sandboxed labs and assessment quizzes.
          </p>
        </div>

        <div className="p-4 bg-[#050A12] rounded-xl border border-slate-800 font-mono text-xs text-right">
          <div className="text-slate-400">LEVEL {level} ({levelTitle})</div>
          <div className="text-xl font-extrabold text-[var(--cyber-primary)] text-cyber-glow">{xp} XP</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((ach) => {
          const Icon = getIcon(ach.iconName);
          const isUnlocked = !!ach.unlockedAt;
          return (
            <CyberCard
              key={ach.id}
              title={ach.title}
              badge={isUnlocked ? 'UNLOCKED ✓' : 'LOCKED 🔒'}
              icon={<Icon className="w-5 h-5" />}
              glow={isUnlocked}
              hoverEffect={false}
            >
              <div className="space-y-3 font-mono text-xs">
                <p className="text-slate-300 font-sans text-xs leading-relaxed">{ach.description}</p>
                <div className="flex items-center justify-between text-slate-400 pt-2 border-t border-slate-800/80">
                  <span>Category: {ach.category}</span>
                  <span className="text-[var(--cyber-primary)] font-bold">+{ach.xpReward} XP</span>
                </div>
              </div>
            </CyberCard>
          );
        })}
      </div>
    </div>
  );
};
