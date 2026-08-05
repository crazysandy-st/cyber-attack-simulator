import React, { useState } from 'react';
import { Network, Server, HardDrive, Shield, Lock, Cpu, Globe, CheckCircle2 } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { useGame } from '../context/GameContext';

interface NodeInfo {
  id: string;
  name: string;
  type: string;
  ip: string;
  ports: Array<{ port: number; service: string; status: 'OPEN' | 'FILTERED' | 'CLOSED' }>;
}

const NETWORK_NODES: NodeInfo[] = [
  { id: '1', name: 'User Workstation', type: 'Client', ip: '192.168.1.50', ports: [{ port: 443, service: 'HTTPS Client', status: 'OPEN' }] },
  { id: '2', name: 'Enterprise Firewall', type: 'Gateway', ip: '192.168.1.1', ports: [{ port: 443, service: 'HTTPS Admin', status: 'OPEN' }, { port: 22, service: 'SSH', status: 'FILTERED' }] },
  { id: '3', name: 'Nginx Web Server', type: 'Web Server', ip: '10.0.0.10', ports: [{ port: 80, service: 'HTTP (Redirects to 443)', status: 'OPEN' }, { port: 443, service: 'HTTPS SSL', status: 'OPEN' }] },
  { id: '4', name: 'PostgreSQL Database', type: 'Database', ip: '10.0.0.25', ports: [{ port: 5432, service: 'PostgreSQL DB', status: 'FILTERED' }] },
  { id: '5', name: 'Primary DNS Server', type: 'DNS', ip: '10.0.0.2', ports: [{ port: 53, service: 'DNS Resolver', status: 'OPEN' }] },
];

export const NetworkTopologyLab: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { completeLab } = useGame();
  const [selectedNode, setSelectedNode] = useState<NodeInfo>(NETWORK_NODES[2]);

  const handleFinish = () => {
    completeLab('network', 150);
    onNavigate('/quiz');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)]">
        <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-2 font-mono font-bold text-sm">
          <Network className="w-5 h-5" />
          <span>SANDBOXED_LAB // TOPOLOGY_PORTS_V5</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white mb-2">
          Network Topology & Service Exposure Analysis
        </h1>
        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          Inspect synthetic node topologies and common port exposures (HTTP 80, HTTPS 443, SSH 22, DNS 53, DB 5432) to understand network perimeter defense.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <CyberCard title="Network Node Map (Click Node to Inspect)" icon={<Network className="w-5 h-5" />}>
          <div className="grid grid-cols-1 gap-3 font-mono text-xs">
            {NETWORK_NODES.map((node) => (
              <div
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  selectedNode.id === node.id
                    ? 'bg-[var(--cyber-dim)] border-[var(--cyber-primary)] shadow-[0_0_15px_var(--cyber-dim)]'
                    : 'bg-cyber-card border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Server className="w-5 h-5 text-[var(--cyber-primary)]" />
                  <div>
                    <div className="font-bold text-white text-sm">{node.name}</div>
                    <div className="text-slate-400">{node.type} • {node.ip}</div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded text-[10px] bg-slate-800 text-[var(--cyber-primary)] border border-slate-700">
                  {node.ports.length} Services
                </span>
              </div>
            ))}
          </div>
        </CyberCard>

        <CyberCard title={`Inspector: ${selectedNode.name}`} icon={<Server className="w-5 h-5" />}>
          <div className="space-y-4 font-mono text-xs">
            <div className="p-3 bg-[#020409] rounded border border-slate-800">
              <span className="text-slate-500 font-bold">INTERNAL IP ADDRESS:</span>
              <div className="text-white font-bold">{selectedNode.ip}</div>
            </div>

            <div className="space-y-2">
              <span className="text-slate-400 font-bold">PORT EXPOSURE AUDIT:</span>
              {selectedNode.ports.map((p, idx) => (
                <div key={idx} className="p-3 rounded bg-cyber-card border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-white font-bold">Port {p.port}</span>
                    <span className="text-slate-400 ml-2">({p.service})</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                    p.status === 'OPEN' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/40'
                  }`}>
                    {p.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </CyberCard>
      </div>

      <div className="glass-panel p-6 rounded-xl flex items-center justify-between">
        <div>
          <h3 className="font-mono font-bold text-white text-lg">Lab Complete (+150 XP)</h3>
          <p className="text-xs text-slate-400">Take the assessment quiz to test your network topology knowledge.</p>
        </div>
        <CyberButton variant="success" onClick={handleFinish}>
          TAKE ASSESSMENT QUIZ
        </CyberButton>
      </div>
    </div>
  );
};
