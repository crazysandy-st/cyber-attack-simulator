import React, { useState } from 'react';
import { ShieldCheck, ShieldAlert, Users, Database, BookOpen, Activity, Lock } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { useAuth } from '../context/AuthContext';

export const AdminDashboardPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { user, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState<'USERS' | 'LABS' | 'EVENTS'>('USERS');

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto py-24 text-center font-mono space-y-4">
        <ShieldAlert className="w-12 h-12 text-red-400 mx-auto" />
        <h1 className="text-xl font-bold text-white">403 ACCESS DENIED</h1>
        <p className="text-xs text-slate-400">Administrative authorization required. Log in with admin credentials.</p>
        <CyberButton onClick={() => onNavigate('/login')}>GO TO LOGIN</CyberButton>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-purple-500/50 flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-3 text-purple-400 mb-1 font-mono font-bold text-sm">
            <Lock className="w-5 h-5" />
            <span>ADMINISTRATOR_CONTROL_PANEL // AUTH_GRANTED</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white">
            System Administration & Control Dashboard
          </h1>
        </div>
      </div>

      <div className="flex items-center space-x-3 bg-[#050A12] p-2 rounded-xl border border-slate-800 font-mono text-xs">
        <button
          onClick={() => setActiveTab('USERS')}
          className={`px-4 py-2 rounded-lg transition-all ${
            activeTab === 'USERS' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          Manage Users
        </button>
        <button
          onClick={() => setActiveTab('LABS')}
          className={`px-4 py-2 rounded-lg transition-all ${
            activeTab === 'LABS' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          Manage Labs
        </button>
      </div>

      <CyberCard title="Registered User Accounts" icon={<Users className="w-5 h-5" />}>
        <div className="space-y-2 font-mono text-xs">
          <div className="p-3 bg-[#020409] rounded border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-white font-bold">Alex Mercer (admin@cyberattack.sim)</span>
              <span className="text-slate-400 block text-[10px]">Role: ADMIN • Level 6</span>
            </div>
            <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-bold">ADMIN</span>
          </div>
          <div className="p-3 bg-[#020409] rounded border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-white font-bold">Cyber Recruit (recruit@cyberattack.sim)</span>
              <span className="text-slate-400 block text-[10px]">Role: USER • Level 1</span>
            </div>
            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-bold">USER</span>
          </div>
        </div>
      </CyberCard>
    </div>
  );
};
