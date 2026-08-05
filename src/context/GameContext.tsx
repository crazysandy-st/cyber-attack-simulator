import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { useAuth } from './AuthContext';
import { useSound } from './SoundContext';
import { Achievement } from '../types';

interface GameContextType {
  xp: number;
  level: number;
  levelTitle: string;
  completedLabs: string[];
  achievements: Achievement[];
  addXp: (amount: number, reason: string) => void;
  completeLab: (labId: string, xpReward: number) => void;
  unlockAchievement: (achievementId: string) => void;
}

export const ALL_ACHIEVEMENTS: Achievement[] = [
  { id: 'ach_first_login', title: 'First Login', description: 'Initialized your Cyber Security Operations Terminal', iconName: 'Terminal', category: 'PROGRESSION', xpReward: 50 },
  { id: 'ach_first_lab', title: 'First Lab Completed', description: 'Completed your first hands-on sandboxed lab simulation', iconName: 'Play', category: 'LABS', xpReward: 100 },
  { id: 'ach_sql_master', title: 'SQL Defender', description: 'Mastered SQL injection visualization and parameterized query defenses', iconName: 'Database', category: 'SECURITY', xpReward: 200 },
  { id: 'ach_xss_guardian', title: 'XSS Guardian', description: 'Understood Reflected/DOM XSS & mastered output encoding defenses', iconName: 'Code', category: 'SECURITY', xpReward: 200 },
  { id: 'ach_password_master', title: 'Password Master', description: 'Analyzed password entropy & cracked low-complexity common patterns', iconName: 'Key', category: 'SECURITY', xpReward: 150 },
  { id: 'ach_network_explorer', title: 'Network Explorer', description: 'Visualized TCP/IP packet flows & network topology boundaries', iconName: 'Globe', category: 'LABS', xpReward: 150 },
  { id: 'ach_phishing_detective', title: 'Phishing Detective', description: 'Identified spoofed email headers & suspicious domain URLs', iconName: 'ShieldAlert', category: 'SECURITY', xpReward: 150 },
  { id: 'ach_quiz_champ', title: 'Quiz Champion', description: 'Scored 100% on a security assessment quiz', iconName: 'Award', category: 'QUIZZES', xpReward: 250 },
  { id: 'ach_cyber_apprentice', title: 'Cyber Apprentice', description: 'Reached Level 3 Security Explorer status', iconName: 'Zap', category: 'PROGRESSION', xpReward: 300 },
  { id: 'ach_cyber_guardian', title: 'Cyber Guardian', description: 'Mastered all core defensive labs & earned certification', iconName: 'ShieldCheck', category: 'PROGRESSION', xpReward: 500 },
];

export const LEVEL_TITLES: { [level: number]: string } = {
  1: 'Cyber Rookie',
  2: 'Security Learner',
  3: 'Cyber Explorer',
  4: 'Security Analyst',
  5: 'Cyber Defender',
  6: 'Security Specialist',
  7: 'Cyber Guardian',
};

const XP_PER_LEVEL = 500;

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, updateProfile } = useAuth();
  const { playAchievement, playSimulationCompleted } = useSound();

  const [xp, setXp] = useState<number>(user?.xp || 150);
  const [completedLabs, setCompletedLabs] = useState<string[]>(user?.completedLabs || []);
  const [unlockedAchievementIds, setUnlockedAchievementIds] = useState<string[]>(user?.achievements || ['ach_first_login']);

  useEffect(() => {
    if (user) {
      setXp(user.xp);
      setCompletedLabs(user.completedLabs || []);
      setUnlockedAchievementIds(user.achievements || ['ach_first_login']);
    }
  }, [user?.id]);

  const level = Math.min(7, Math.floor(xp / XP_PER_LEVEL) + 1);
  const levelTitle = LEVEL_TITLES[level] || 'Cyber Guardian';

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00BFFF', '#00FFFF', '#00FF66']
      });
    } catch {}
  };

  const addXp = (amount: number, reason: string) => {
    const newXp = xp + amount;
    setXp(newXp);
    updateProfile({ xp: newXp, level: Math.min(7, Math.floor(newXp / XP_PER_LEVEL) + 1) });
    
    // Level up check
    const newLevel = Math.min(7, Math.floor(newXp / XP_PER_LEVEL) + 1);
    if (newLevel > level) {
      triggerConfetti();
      playAchievement();
    }
  };

  const completeLab = (labId: string, xpReward: number) => {
    if (!completedLabs.includes(labId)) {
      const updated = [...completedLabs, labId];
      setCompletedLabs(updated);
      addXp(xpReward, `Completed Lab: ${labId}`);
      updateProfile({ completedLabs: updated });
      playSimulationCompleted();

      if (updated.length === 1) {
        unlockAchievement('ach_first_lab');
      }

      if (labId === 'sql-injection') unlockAchievement('ach_sql_master');
      if (labId === 'xss') unlockAchievement('ach_xss_guardian');
      if (labId === 'password-security') unlockAchievement('ach_password_master');
      if (labId === 'packet-flow') unlockAchievement('ach_network_explorer');
      if (labId === 'phishing') unlockAchievement('ach_phishing_detective');
    }
  };

  const unlockAchievement = (achievementId: string) => {
    if (!unlockedAchievementIds.includes(achievementId)) {
      const updated = [...unlockedAchievementIds, achievementId];
      setUnlockedAchievementIds(updated);
      const achObj = ALL_ACHIEVEMENTS.find(a => a.id === achievementId);
      if (achObj) {
        addXp(achObj.xpReward, `Unlocked Achievement: ${achObj.title}`);
      }
      updateProfile({ achievements: updated });
      playAchievement();
      triggerConfetti();
    }
  };

  const achievements = ALL_ACHIEVEMENTS.map(ach => ({
    ...ach,
    unlockedAt: unlockedAchievementIds.includes(ach.id) ? 'Unlocked' : undefined,
  }));

  return (
    <GameContext.Provider
      value={{
        xp,
        level,
        levelTitle,
        completedLabs,
        achievements,
        addXp,
        completeLab,
        unlockAchievement,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be used within a GameProvider');
  return context;
};
