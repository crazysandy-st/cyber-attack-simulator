import React, { useState } from 'react';
import { Activity, ShieldCheck, Database, Code, Radio, Lock, Zap, Award, Flame, RefreshCw } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { useGame } from '../context/GameContext';
import { SimulationEvent } from '../types';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const MOCK_SIMULATION_EVENTS: SimulationEvent[] = [
  { id: 'ev_01', timestamp: '16:02:10', type: 'SQL Injection', severity: 'high', sourceIp: '192.168.1.105', target: 'Mock Login API', status: 'BLOCKED' },
  { id: 'ev_02', timestamp: '16:01:45', type: 'XSS Attack', severity: 'medium', sourceIp: '192.168.1.112', target: 'Comment Sandbox', status: 'DEFENDED' },
  { id: 'ev_03', timestamp: '16:00:22', type: 'Failed Login', severity: 'low', sourceIp: '10.0.0.44', target: 'Auth Service', status: 'SIMULATED' },
  { id: 'ev_04', timestamp: '15:58:11', type: 'Packet Inspection', severity: 'low', sourceIp: '172.16.0.12', target: 'Wireshark Hop', status: 'DETECTED' },
  { id: 'ev_05', timestamp: '15:55:04', type: 'CSRF Attempt', severity: 'high', sourceIp: '192.168.1.201', target: 'Bank Transfer API', status: 'BLOCKED' },
];

const WEEKLY_ACTIVITY_DATA = [
  { day: 'Mon', simulations: 12, completed: 2 },
  { day: 'Tue', simulations: 18, completed: 3 },
  { day: 'Wed', simulations: 25, completed: 4 },
  { day: 'Thu', simulations: 15, completed: 2 },
  { day: 'Fri', simulations: 30, completed: 5 },
  { day: 'Sat', simulations: 22, completed: 3 },
  { day: 'Sun', simulations: 28, completed: 4 },
];

const SEVERITY_DONUT_DATA = [
  { name: 'Critical', value: 15, color: '#FF3344' },
  { name: 'High', value: 35, color: '#FFB000' },
  { name: 'Medium', value: 30, color: '#00BFFF' },
  { name: 'Low', value: 20, color: '#00FF66' },
];

export const DashboardPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { xp, level, levelTitle, completedLabs } = useGame();
  const [events, setEvents] = useState<SimulationEvent[]>(MOCK_SIMULATION_EVENTS);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-sans">
      {/* Header */}
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-1 font-mono font-bold text-sm">
            <Activity className="w-5 h-5" />
            <span>SOC_OPERATIONS_CENTER // LIVE_DASHBOARD</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white">
            Security Operations Center (SOC) Dashboard
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            ⚠️ All metrics represent SYNTHETIC educational lab events.
          </p>
        </div>

        <div className="flex items-center space-x-3 font-mono text-xs">
          <div className="p-3 bg-[#050A12] rounded-lg border border-slate-800 text-center">
            <div className="text-slate-400">LEVEL {level}</div>
            <div className="text-white font-bold text-sm">{levelTitle}</div>
          </div>
          <div className="p-3 bg-[#050A12] rounded-lg border border-slate-800 text-center">
            <div className="text-slate-400">TOTAL XP</div>
            <div className="text-[var(--cyber-primary)] font-bold text-sm">{xp} XP</div>
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
        <div className="glass-panel p-4 rounded-xl border border-slate-800 space-y-1">
          <span className="text-slate-400">SIMULATED EVENTS TODAY</span>
          <div className="text-2xl font-extrabold text-white">150 Events</div>
          <span className="text-[10px] text-emerald-400">+12% from yesterday</span>
        </div>

        <div className="glass-panel p-4 rounded-xl border border-slate-800 space-y-1">
          <span className="text-slate-400">BLOCKED SIMULATIONS</span>
          <div className="text-2xl font-extrabold text-[#00FF66]">142 Blocked</div>
          <span className="text-[10px] text-[var(--cyber-primary)]">94.6% Defense Rate</span>
        </div>

        <div className="glass-panel p-4 rounded-xl border border-slate-800 space-y-1">
          <span className="text-slate-400">COMPLETED LABS</span>
          <div className="text-2xl font-extrabold text-[var(--cyber-primary)]">{completedLabs.length} / 10</div>
          <span className="text-[10px] text-slate-400">Labs Unlocked</span>
        </div>

        <div className="glass-panel p-4 rounded-xl border border-slate-800 space-y-1">
          <span className="text-slate-400">LEARNING STREAK</span>
          <div className="text-2xl font-extrabold text-amber-400 flex items-center space-x-1">
            <Flame className="w-5 h-5" />
            <span>5 Days</span>
          </div>
          <span className="text-[10px] text-amber-400">Active streak</span>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <CyberCard className="lg:col-span-2" title="Weekly Simulation & Progress Activity" icon={<Activity className="w-5 h-5" />}>
          <div className="h-64 pt-4 font-mono text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={WEEKLY_ACTIVITY_DATA}>
                <XAxis dataKey="day" stroke="#94A3B8" />
                <YAxis stroke="#94A3B8" />
                <Tooltip contentStyle={{ backgroundColor: '#07111F', borderColor: '#00BFFF' }} />
                <Bar dataKey="simulations" fill="#00BFFF" radius={[4, 4, 0, 0]} />
                <Bar dataKey="completed" fill="#00FF66" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CyberCard>

        <CyberCard title="Severity Distribution" icon={<ShieldCheck className="w-5 h-5" />}>
          <div className="h-64 flex flex-col items-center justify-center font-mono text-xs">
            <ResponsiveContainer width="100%" height="80%">
              <PieChart>
                <Pie data={SEVERITY_DONUT_DATA} innerRadius={50} outerRadius={70} dataKey="value">
                  {SEVERITY_DONUT_DATA.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#07111F', borderColor: '#00BFFF' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-2 justify-center text-[10px]">
              {SEVERITY_DONUT_DATA.map((item, idx) => (
                <span key={idx} className="flex items-center space-x-1 text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                  <span>{item.name} ({item.value}%)</span>
                </span>
              ))}
            </div>
          </div>
        </CyberCard>
      </div>

      {/* Live Event Ticker Feed */}
      <CyberCard title="Live Synthetic Event Feed (Real-Time Sandbox Logs)" icon={<Activity className="w-5 h-5" />}>
        <div className="space-y-2 font-mono text-xs">
          {events.map((ev) => (
            <div key={ev.id} className="p-3 bg-[#020409] rounded-lg border border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-slate-500 font-bold">{ev.timestamp}</span>
                <span className="text-white font-bold">{ev.type}</span>
                <span className="text-slate-400">Target: {ev.target} ({ev.sourceIp})</span>
              </div>
              <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                ev.status === 'BLOCKED' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/40'
              }`}>
                {ev.status}
              </span>
            </div>
          ))}
        </div>
      </CyberCard>
    </div>
  );
};
