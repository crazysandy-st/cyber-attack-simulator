import React, { useState } from 'react';
import { Bell, X, ShieldAlert, Award, Play, CheckCircle2 } from 'lucide-react';
import { NotificationItem } from '../../types';

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  { id: '1', title: 'Lab Simulation Ready', message: 'SQL Injection Sandboxed Lab environment loaded.', type: 'lab', timestamp: '10m ago', read: false },
  { id: '2', title: 'Achievement Unlocked', message: 'You unlocked the "First Login" badge (+50 XP)!', type: 'achievement', timestamp: '1h ago', read: false },
  { id: '3', title: 'Security Alert Simulated', message: 'XSS Reflected attack pattern defended in sandbox.', type: 'warning', timestamp: '3h ago', read: true },
];

export const NotificationCenter: React.FC<NotificationCenterProps> = ({ isOpen, onClose }) => {
  const [items, setItems] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  if (!isOpen) return null;

  const markAllRead = () => {
    setItems(items.map(i => ({ ...i, read: true })));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end p-4 pt-20 bg-black/50 backdrop-blur-xs">
      <div className="w-full max-w-sm glass-panel-glow rounded-xl border border-[var(--cyber-primary)] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between p-4 bg-[#050A12] border-b border-slate-800">
          <div className="flex items-center space-x-2 text-white font-mono text-sm font-bold">
            <Bell className="w-4 h-4 text-[var(--cyber-primary)]" />
            <span>NOTIFICATIONS</span>
          </div>
          <div className="flex items-center space-x-2">
            <button onClick={markAllRead} className="text-xs text-[var(--cyber-primary)] hover:underline font-mono">
              Mark all read
            </button>
            <button onClick={onClose} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="max-h-80 overflow-y-auto p-3 space-y-2 bg-[#020409]/90">
          {items.map((item) => (
            <div
              key={item.id}
              className={`p-3 rounded-lg border text-sm transition-all ${
                item.read ? 'bg-cyber-card/50 border-slate-800 text-slate-400' : 'bg-cyber-card border-slate-700 text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono font-bold text-xs text-[var(--cyber-primary)]">{item.title}</span>
                <span className="text-[10px] text-slate-500">{item.timestamp}</span>
              </div>
              <p className="text-xs leading-relaxed">{item.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
