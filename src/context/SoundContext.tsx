import React, { createContext, useContext, useState, useEffect } from 'react';
import { cyberSound } from '../assets/audio';

interface SoundContextType {
  soundEnabled: boolean;
  toggleSound: () => void;
  playClick: () => void;
  playTerminalKey: () => void;
  playScan: () => void;
  playAchievement: () => void;
  playSimulationStarted: () => void;
  playSimulationCompleted: () => void;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    return localStorage.getItem('cyber_sound_enabled') === 'true'; // OFF by default as per requirement 82
  });

  useEffect(() => {
    localStorage.setItem('cyber_sound_enabled', String(soundEnabled));
    cyberSound.setEnabled(soundEnabled);
  }, [soundEnabled]);

  const toggleSound = () => {
    setSoundEnabled(prev => !prev);
  };

  return (
    <SoundContext.Provider
      value={{
        soundEnabled,
        toggleSound,
        playClick: () => cyberSound.playClick(),
        playTerminalKey: () => cyberSound.playTerminalKey(),
        playScan: () => cyberSound.playScan(),
        playAchievement: () => cyberSound.playAchievement(),
        playSimulationStarted: () => cyberSound.playSimulationStarted(),
        playSimulationCompleted: () => cyberSound.playSimulationCompleted(),
      }}
    >
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = () => {
  const context = useContext(SoundContext);
  if (!context) throw new Error('useSound must be used within a SoundProvider');
  return context;
};
