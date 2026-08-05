import React, { useState } from 'react';
import { Award, Trophy, User, ShieldCheck } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { useAuth } from '../context/AuthContext';

interface LeaderboardEntry {
  rank: number;
  displayName: string;
  level: number;
  xp: number;
  badgesCount: number;
  labsCount: number;
  isCurrentUser?: boolean;
}

const DEMO_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, displayName: 'CyberGuardian_99', level: 7, xp: 5400, badgesCount: 10, labsCount: 10 },
  { rank: 2, displayName: 'Alex Mercer (Admin)', level: 6, xp: 4850, badgesCount: 8, labsCount: 8, isCurrentUser: true },
  { rank: 3, displayName: 'NetSec_Analyst', level: 5, xp: 3900, badgesCount: 7, labsCount: 7 },
  { rank: 4, displayName: 'ZeroTrust_Dev', level: 4, xp: 2800, badgesCount: 5, labsCount: 6 },
  { rank: 5, displayName: 'CryptoKnight', level: 4, xp: 2450, badgesCount: 4, labsCount: 5 },
  { rank: 6, displayName: 'ByteDefender', level: 3, xp: 1950, badgesCount: 3, labsCount: 4 },
];

export const LeaderboardPage: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const [optOut, setOptOut] = useState<boolean>(user?.leaderboardOptOut || false);

  const toggleOptOut = () => {
    const newVal = !optOut;
    setOptOut(newVal);
    updateProfile({ leaderboardOptOut: newVal });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-1 font-mono font-bold text-sm">
            <Trophy className="w-5 h-5" />
            <span>GLOBAL_LEADERBOARD // HALL_OF_FAME</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white">
            Global Defensive Leaderboard
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Top cybersecurity learners ranked by level progression, earned XP, and completed labs.
          </p>
        </div>

        <button
          onClick={toggleOptOut}
          className={`px-4 py-2 rounded-lg font-mono text-xs font-semibold border transition-all ${
            optOut
              ? 'bg-red-500/20 text-red-400 border-red-500/40'
              : 'bg-[var(--cyber-dim)] text-[var(--cyber-primary)] border-[var(--cyber-primary)]'
          }`}
        >
          {optOut ? '🔒 Private (Hidden from Leaderboard)' : '🌐 Public Leaderboard Visible'}
        </button>
      </div>

      <CyberCard title="Top Defensive Cyber Security Learners" icon={<Trophy className="w-5 h-5" />}>
        <div className="space-y-3 font-mono text-xs">
          {DEMO_LEADERBOARD.map((entry) => (
            <div
              key={entry.rank}
              className={`p-4 rounded-xl border flex items-center justify-between transition-all ${
                entry.isCurrentUser
                  ? 'bg-[var(--cyber-dim)] border-[var(--cyber-primary)] shadow-[0_0_15px_var(--cyber-dim)]'
                  : 'bg-cyber-card border-slate-800'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                  entry.rank === 1 ? 'bg-amber-400 text-black' : entry.rank === 2 ? 'bg-slate-300 text-black' : entry.rank === 3 ? 'bg-amber-700 text-white' : 'bg-slate-800 text-slate-300'
                }`}>
                  #{entry.rank}
                </div>
                <div>
                  <div className="font-bold text-white text-sm flex items-center space-x-2">
                    <span>{entry.displayName}</span>
                    {entry.isCurrentUser && (
                      <span className="px-2 py-0.5 rounded text-[10px] bg-[var(--cyber-primary)] text-black font-bold">
                        YOU
                      </span>
                    )}
                  </div>
                  <div className="text-slate-400">Level {entry.level} • {entry.labsCount} Labs Completed</div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-[var(--cyber-primary)] font-bold text-sm">{entry.xp} XP</div>
                <div className="text-slate-400 text-[10px]">{entry.badgesCount} Badges</div>
              </div>
            </div>
          ))}
        </div>
      </CyberCard>
    </div>
  );
};
