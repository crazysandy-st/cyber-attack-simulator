import React, { useState, useRef, useEffect } from 'react';
import { X, Terminal as TerminalIcon, CornerDownLeft } from 'lucide-react';
import { useSound } from '../../context/SoundContext';
import { useTheme } from '../../context/ThemeContext';
import { useGame } from '../../context/GameContext';

interface CyberTerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const CyberTerminalModal: React.FC<CyberTerminalModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const { playTerminalKey } = useSound();
  const { theme, setTheme, setMatrixMode } = useTheme();
  const { xp, level, levelTitle } = useGame();

  const [inputCommand, setInputCommand] = useState('');
  const [history, setHistory] = useState<Array<{ text: string; type: 'cmd' | 'output' | 'error' | 'sys' }>>([
    { text: 'CYBER ATTACK SIMULATOR CLI v2.4 [SECURE TERMINAL OPERATIONAL]', type: 'sys' },
    { text: 'Type "help" to view available navigation & system control commands.', type: 'sys' },
  ]);

  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    setHistory(prev => [...prev, { text: `> ${trimmed}`, type: 'cmd' }]);
    setInputCommand('');

    const parts = trimmed.toLowerCase().split(' ');
    const cmd = parts[0];
    const arg = parts[1];

    switch (cmd) {
      case 'help':
        setHistory(prev => [
          ...prev,
          { text: 'AVAILABLE COMMANDS:', type: 'sys' },
          { text: '  labs            - Navigate to Sandboxed Security Labs', type: 'output' },
          { text: '  dashboard       - Navigate to SOC Operations Dashboard', type: 'output' },
          { text: '  threatmap       - Navigate to Threat Map', type: 'output' },
          { text: '  learn           - Navigate to Course Catalog', type: 'output' },
          { text: '  prevention      - Navigate to Defense & Prevention Guides', type: 'output' },
          { text: '  quiz            - Navigate to Knowledge Assessment Quiz', type: 'output' },
          { text: '  achievements    - View unlocked Badges & XP status', type: 'output' },
          { text: '  leaderboard     - Navigate to Global Leaderboard', type: 'output' },
          { text: '  profile         - View user profile & settings', type: 'output' },
          { text: '  status          - Display system status & user security level', type: 'output' },
          { text: '  theme [blue|matrix|red] - Switch application theme', type: 'output' },
          { text: '  matrix          - Enable Matrix Rain visual mode', type: 'output' },
          { text: '  clear           - Clear terminal log output', type: 'output' },
          { text: '  exit / close    - Close terminal interface', type: 'output' },
        ]);
        break;

      case 'labs':
        onNavigate('/labs');
        onClose();
        break;

      case 'dashboard':
        onNavigate('/dashboard');
        onClose();
        break;

      case 'threatmap':
        onNavigate('/threat-map');
        onClose();
        break;

      case 'learn':
      case 'courses':
        onNavigate('/learn');
        onClose();
        break;

      case 'prevention':
        onNavigate('/prevention');
        onClose();
        break;

      case 'quiz':
        onNavigate('/quiz');
        onClose();
        break;

      case 'achievements':
        setHistory(prev => [
          ...prev,
          { text: `CURRENT STATUS: Level ${level} (${levelTitle}) | XP: ${xp}`, type: 'sys' },
          { text: 'Navigating to Achievements page...', type: 'output' },
        ]);
        setTimeout(() => {
          onNavigate('/achievements');
          onClose();
        }, 600);
        break;

      case 'leaderboard':
        onNavigate('/leaderboard');
        onClose();
        break;

      case 'profile':
        onNavigate('/profile');
        onClose();
        break;

      case 'status':
        setHistory(prev => [
          ...prev,
          { text: `SYSTEM STATUS: SECURE | ENVIRONMENT: SANDBOXED`, type: 'sys' },
          { text: `USER LEVEL: ${level} (${levelTitle})`, type: 'output' },
          { text: `TOTAL XP: ${xp}`, type: 'output' },
          { text: `ACTIVE THEME: ${theme.toUpperCase()}`, type: 'output' },
        ]);
        break;

      case 'theme':
        if (arg === 'matrix' || arg === 'green') {
          setTheme('matrix-green');
          setHistory(prev => [...prev, { text: 'Theme updated to MATRIX GREEN', type: 'sys' }]);
        } else if (arg === 'red') {
          setTheme('red-team');
          setHistory(prev => [...prev, { text: 'Theme updated to RED TEAM', type: 'sys' }]);
        } else if (arg === 'blue') {
          setTheme('cyber-blue');
          setHistory(prev => [...prev, { text: 'Theme updated to CYBER BLUE', type: 'sys' }]);
        } else {
          setHistory(prev => [...prev, { text: 'Usage: theme [blue | matrix | red]', type: 'error' }]);
        }
        break;

      case 'matrix':
        setMatrixMode(true);
        setHistory(prev => [...prev, { text: 'MATRIX MODE ENGAGED.', type: 'sys' }]);
        break;

      case 'clear':
        setHistory([]);
        break;

      case 'exit':
      case 'close':
        onClose();
        break;

      default:
        setHistory(prev => [
          ...prev,
          { text: `Command not recognized: "${trimmed}". Type "help" for valid commands.`, type: 'error' },
        ]);
        break;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl glass-panel-glow rounded-xl border border-[var(--cyber-primary)] overflow-hidden shadow-2xl">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#050A12] border-b border-slate-800">
          <div className="flex items-center space-x-2 text-[var(--cyber-primary)] font-mono text-sm font-bold">
            <TerminalIcon className="w-4 h-4" />
            <span>CYBER_TERMINAL_SHELL // INTERACTIVE_CLI</span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Terminal Body */}
        <div className="p-4 h-96 overflow-y-auto font-mono text-sm space-y-2 bg-[#020409]/90 text-slate-200">
          {history.map((item, idx) => (
            <div
              key={idx}
              className={`${
                item.type === 'cmd'
                  ? 'text-[var(--cyber-primary)] font-semibold'
                  : item.type === 'sys'
                  ? 'text-[#00FFFF]'
                  : item.type === 'error'
                  ? 'text-red-400'
                  : 'text-slate-300'
              }`}
            >
              {item.text}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        {/* Command Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCommand(inputCommand);
          }}
          className="flex items-center px-4 py-3 bg-[#050A12] border-t border-slate-800"
        >
          <span className="text-[var(--cyber-primary)] font-mono font-bold mr-2">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={inputCommand}
            onChange={(e) => {
              setInputCommand(e.target.value);
              playTerminalKey();
            }}
            placeholder="Type a command (e.g. 'help', 'labs', 'status')..."
            className="flex-1 bg-transparent font-mono text-sm text-white focus:outline-none placeholder-slate-600"
          />
          <button type="submit" className="text-slate-400 hover:text-[var(--cyber-primary)]">
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
