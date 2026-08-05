import React, { useState } from 'react';
import { Radio, ShieldCheck, ShieldAlert, Play, Eye, Server, Cpu, Globe, Lock, ArrowRight } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { useGame } from '../context/GameContext';
import { useSound } from '../context/SoundContext';

interface PacketData {
  id: string;
  source: string;
  dest: string;
  protocol: 'HTTP' | 'HTTPS' | 'TCP' | 'DNS';
  port: number;
  size: number;
  payload: string;
  encrypted: boolean;
}

export const PacketFlowLab: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { completeLab } = useGame();
  const { playSimulationStarted } = useSound();

  const [activeStep, setActiveStep] = useState<number>(0);
  const [useEncryption, setUseEncryption] = useState<boolean>(true);
  const [selectedPacket, setSelectedPacket] = useState<PacketData | null>(null);

  const steps = ['DEVICE', 'SWITCH', 'ROUTER', 'FIREWALL', 'INTERNET', 'WEB SERVER'];

  const samplePacket: PacketData = {
    id: 'pkt_998811',
    source: '192.168.1.105 (Client Device)',
    dest: '104.21.55.2 (Web Server)',
    protocol: useEncryption ? 'HTTPS' : 'HTTP',
    port: useEncryption ? 443 : 80,
    size: 512,
    payload: useEncryption ? '0x8f9a2b7c4d1e... [ENCRYPTED TLS PAYLOAD]' : 'GET /login?user=admin&pass=secret123 HTTP/1.1',
    encrypted: useEncryption,
  };

  const handleStartFlow = () => {
    playSimulationStarted();
    setActiveStep(0);
    let step = 0;
    const interval = setInterval(() => {
      if (step < steps.length - 1) {
        step++;
        setActiveStep(step);
      } else {
        clearInterval(interval);
      }
    }, 600);
  };

  const handleFinish = () => {
    completeLab('packet-flow', 150);
    onNavigate('/quiz');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 font-sans">
      {/* Header */}
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)]">
        <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-2 font-mono font-bold text-sm">
          <Radio className="w-5 h-5" />
          <span>SANDBOXED_LAB // PACKET_INSPECTOR_V4</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white mb-2">
          Packet Flow & MITM Eavesdropping Defense
        </h1>
        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          Visualize synthetic packet flow across network hops (Device → Switch → Router → Firewall → Internet → Server). Compare unencrypted HTTP payload interception versus TLS-encrypted HTTPS security.
        </p>
      </div>

      {/* Encryption Toggle Controls */}
      <div className="flex items-center space-x-4 bg-[#050A12] p-2 rounded-xl border border-slate-800 font-mono text-sm">
        <button
          onClick={() => setUseEncryption(true)}
          className={`flex-1 py-2.5 rounded-lg flex items-center justify-center space-x-2 transition-all ${
            useEncryption ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-[0_0_10px_rgba(0,255,102,0.3)]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Lock className="w-4 h-4" />
          <span>Encrypted HTTPS (TLS Port 443)</span>
        </button>

        <button
          onClick={() => setUseEncryption(false)}
          className={`flex-1 py-2.5 rounded-lg flex items-center justify-center space-x-2 transition-all ${
            !useEncryption ? 'bg-red-500/20 text-red-400 border border-red-500/50 shadow-[0_0_10px_rgba(255,51,68,0.3)]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>Unencrypted HTTP (Plaintext Port 80)</span>
        </button>
      </div>

      {/* Animated Flow Canvas Bar */}
      <div className="glass-panel p-6 rounded-xl border border-[var(--cyber-primary)]/40 space-y-6">
        <div className="flex items-center justify-between">
          <span className="font-mono font-bold text-white text-sm">NETWORK TOPOLOGY HOP FLOW:</span>
          <CyberButton onClick={handleStartFlow} icon={<Play className="w-4 h-4" />}>
            TRANSMIT PACKET
          </CyberButton>
        </div>

        {/* Hops timeline */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {steps.map((stepName, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedPacket(samplePacket)}
              className={`p-3 rounded-lg border text-center font-mono text-xs transition-all cursor-pointer ${
                activeStep === idx
                  ? 'bg-[var(--cyber-dim)] border-[var(--cyber-primary)] text-[var(--cyber-primary)] shadow-[0_0_15px_var(--cyber-glow)] scale-105'
                  : 'bg-cyber-card border-slate-800 text-slate-400'
              }`}
            >
              <div className="text-[10px] text-slate-500 mb-1">HOP {idx + 1}</div>
              <div className="font-bold text-white">{stepName}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Packet Wireshark Inspector Panel */}
      <CyberCard title="Wireshark-Style Synthetic Packet Inspector" icon={<Eye className="w-5 h-5" />}>
        <div className="space-y-4 font-mono text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3 bg-[#020409] rounded border border-slate-800 space-y-1">
              <span className="text-slate-500 font-bold">SOURCE ADDRESS:</span>
              <div className="text-white">{samplePacket.source}</div>
            </div>
            <div className="p-3 bg-[#020409] rounded border border-slate-800 space-y-1">
              <span className="text-slate-500 font-bold">DESTINATION ADDRESS:</span>
              <div className="text-white">{samplePacket.dest}</div>
            </div>
            <div className="p-3 bg-[#020409] rounded border border-slate-800 space-y-1">
              <span className="text-slate-500 font-bold">PROTOCOL & PORT:</span>
              <div className="text-[var(--cyber-primary)] font-bold">{samplePacket.protocol} (Port {samplePacket.port})</div>
            </div>
            <div className="p-3 bg-[#020409] rounded border border-slate-800 space-y-1">
              <span className="text-slate-500 font-bold">ENCRYPTION STATUS:</span>
              <div className={samplePacket.encrypted ? 'text-emerald-400 font-bold' : 'text-red-400 font-bold'}>
                {samplePacket.encrypted ? '🔒 TLS 1.3 AES-GCM Encrypted' : '⚠️ Unencrypted Plaintext'}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-cyber-card border border-slate-800 space-y-2">
            <span className="text-slate-400 font-bold">INTERCEPTED PAYLOAD DATA:</span>
            <div className={`p-3 rounded bg-[#020409] font-mono break-all ${
              samplePacket.encrypted ? 'text-emerald-300' : 'text-red-300'
            }`}>
              {samplePacket.payload}
            </div>
          </div>
        </div>
      </CyberCard>

      {/* Completion CTA */}
      <div className="glass-panel p-6 rounded-xl flex items-center justify-between">
        <div>
          <h3 className="font-mono font-bold text-white text-lg">Lab Complete (+150 XP)</h3>
          <p className="text-xs text-slate-400">Take the assessment quiz to test your networking packet flow knowledge.</p>
        </div>
        <CyberButton variant="success" onClick={handleFinish}>
          TAKE ASSESSMENT QUIZ
        </CyberButton>
      </div>
    </div>
  );
};
