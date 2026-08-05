import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Globe, ShieldAlert, Zap } from 'lucide-react';

interface NodePoint {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: string;
}

const MOCK_NODES: NodePoint[] = [
  { id: '1', name: 'US-East (New York)', lat: 40.7128, lng: -74.006, type: 'SQL Injection Exercise', severity: 'high', status: 'BLOCKED' },
  { id: '2', name: 'EU-Central (Frankfurt)', lat: 50.1109, lng: 8.6821, type: 'XSS Simulation', severity: 'medium', status: 'DEFENDED' },
  { id: '3', name: 'AP-South (Mumbai)', lat: 19.076, lng: 72.8777, type: 'Packet Inspection Lab', severity: 'low', status: 'ANALYZED' },
  { id: '4', name: 'AP-East (Tokyo)', lat: 35.6762, lng: 139.6503, type: 'Phishing Alert Demo', severity: 'critical', status: 'ISOLATED' },
  { id: '5', name: 'SA-East (São Paulo)', lat: -23.5505, lng: -46.6333, type: 'Password Complexity Test', severity: 'medium', status: 'COMPLETED' },
  { id: '6', name: 'AU-East (Sydney)', lat: -33.8688, lng: 151.2093, type: 'CSRF Token Validation', severity: 'low', status: 'VERIFIED' },
];

export const CyberGlobe: React.FC<{ interactive?: boolean; height?: number }> = ({
  interactive = true,
  height = 360,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const [selectedNode, setSelectedNode] = useState<NodePoint | null>(MOCK_NODES[0]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rotation = 0;
    let animationFrameId: number;

    const render = () => {
      canvas.width = canvas.parentElement?.clientWidth || 500;
      canvas.height = height;

      const width = canvas.width;
      const h = canvas.height;
      const radius = Math.min(width, h) * 0.38;
      const centerX = width / 2;
      const centerY = h / 2;

      ctx.clearRect(0, 0, width, h);

      // Globe Background Glow
      const glowGrad = ctx.createRadialGradient(centerX, centerY, radius * 0.2, centerX, centerY, radius * 1.3);
      glowGrad.addColorStop(0, 'rgba(0, 191, 255, 0.08)');
      glowGrad.addColorStop(1, 'rgba(2, 4, 9, 0)');
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 1.3, 0, Math.PI * 2);
      ctx.fill();

      // Outer Sphere Border
      ctx.strokeStyle = theme === 'matrix-green' ? '#00FF66' : theme === 'red-team' ? '#FF3344' : '#00BFFF';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Latitude lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      for (let i = -60; i <= 60; i += 30) {
        const rad = (i * Math.PI) / 180;
        const rHeight = radius * Math.cos(rad);
        const yOffset = radius * Math.sin(rad);

        ctx.beginPath();
        ctx.ellipse(centerX, centerY + yOffset, radius * Math.cos(rad), rHeight * 0.2, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Longitude lines with rotation
      rotation += 0.005;
      for (let i = 0; i < 180; i += 30) {
        const angle = ((i + rotation * 50) * Math.PI) / 180;
        const xOffset = radius * Math.sin(angle);

        ctx.beginPath();
        ctx.ellipse(centerX, centerY, Math.abs(xOffset), radius, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Project Nodes & Arcs
      const projectedNodes: Array<{ node: NodePoint; x: number; y: number; visible: boolean }> = [];

      MOCK_NODES.forEach((node) => {
        const radLat = (node.lat * Math.PI) / 180;
        const radLng = ((node.lng + rotation * 45) * Math.PI) / 180;

        const x = centerX + radius * Math.cos(radLat) * Math.sin(radLng);
        const y = centerY - radius * Math.sin(radLat);
        const visible = Math.cos(radLng) > -0.2;

        projectedNodes.push({ node, x, y, visible });

        if (visible) {
          // Node Circle
          ctx.fillStyle = node.severity === 'critical' ? '#FF3344' : node.severity === 'high' ? '#FFB000' : '#00FF66';
          ctx.beginPath();
          ctx.arc(x, y, 5, 0, Math.PI * 2);
          ctx.fill();

          // Pulsing Glow
          ctx.strokeStyle = ctx.fillStyle;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(x, y, 9 + Math.sin(Date.now() * 0.005) * 3, 0, Math.PI * 2);
          ctx.stroke();
        }
      });

      // Synthetic Attack Arcs between nodes
      for (let i = 0; i < projectedNodes.length - 1; i++) {
        const n1 = projectedNodes[i];
        const n2 = projectedNodes[i + 1];

        if (n1.visible && n2.visible) {
          ctx.strokeStyle = 'rgba(0, 255, 255, 0.4)';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([4, 4]);

          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          const controlX = (n1.x + n2.x) / 2;
          const controlY = Math.min(n1.y, n2.y) - 30;
          ctx.quadraticCurveTo(controlX, controlY, n2.x, n2.y);
          ctx.stroke();

          ctx.setLineDash([]);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme, height]);

  return (
    <div className="relative w-full glass-panel rounded-xl p-4 overflow-hidden border border-[var(--cyber-primary)]/40">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2 text-xs font-mono font-bold text-[var(--cyber-primary)]">
          <Globe className="w-4 h-4" />
          <span>SYNTHETIC_GLOBAL_THREAT_MONITOR // DEMO_FEED</span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--cyber-dim)] text-[var(--cyber-primary)] border border-[var(--cyber-primary)]/30">
          LIVE ROTATION
        </span>
      </div>

      <canvas ref={canvasRef} className="w-full cursor-grab active:cursor-grabbing" />

      {/* Interactive Selected Node Inspector Panel */}
      {selectedNode && (
        <div className="mt-3 p-3 rounded-lg bg-[#050A12] border border-slate-800 flex items-center justify-between text-xs font-mono">
          <div>
            <div className="text-white font-bold">{selectedNode.name}</div>
            <div className="text-slate-400">{selectedNode.type}</div>
          </div>
          <div className="text-right">
            <span className={`px-2 py-0.5 rounded font-semibold ${
              selectedNode.severity === 'critical' ? 'bg-red-500/20 text-red-400 border border-red-500/40' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
            }`}>
              {selectedNode.status}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
