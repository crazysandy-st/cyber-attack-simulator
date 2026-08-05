import React, { useState } from 'react';
import { Lock, ShieldCheck, ShieldAlert, Play, ArrowRight } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { useGame } from '../context/GameContext';

export const CsrfLab: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { completeLab } = useGame();
  const [protectedMode, setProtectedMode] = useState(false);
  const [executed, setExecuted] = useState(false);

  const handleSimulate = () => {
    setExecuted(true);
  };

  const handleFinish = () => {
    completeLab('csrf', 150);
    onNavigate('/quiz');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)]">
        <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-2 font-mono font-bold text-sm">
          <Lock className="w-5 h-5" />
          <span>SANDBOXED_LAB // CSRF_TOKENS_V7</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white mb-2">
          Cross-Site Request Forgery (CSRF) Defense
        </h1>
        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          Learn how unauthorized state-changing requests are triggered from malicious sites when ambient cookie credentials exist, and explore how Anti-CSRF tokens and SameSite cookies prevent request forgery.
        </p>
      </div>

      <div className="flex items-center space-x-4 bg-[#050A12] p-2 rounded-xl border border-slate-800 font-mono text-sm">
        <button
          onClick={() => { setProtectedMode(false); setExecuted(false); }}
          className={`flex-1 py-2.5 rounded-lg flex items-center justify-center space-x-2 transition-all ${
            !protectedMode ? 'bg-red-500/20 text-red-400 border border-red-500/50 shadow-[0_0_10px_rgba(255,51,68,0.3)]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>Vulnerable Mode (No Anti-CSRF Token)</span>
        </button>

        <button
          onClick={() => { setProtectedMode(true); setExecuted(false); }}
          className={`flex-1 py-2.5 rounded-lg flex items-center justify-center space-x-2 transition-all ${
            protectedMode ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-[0_0_10px_rgba(0,255,102,0.3)]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Protected Mode (Anti-CSRF Token & SameSite=Strict)</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <CyberCard title="Malicious Site Trigger Simulation" icon={<Lock className="w-5 h-5" />}>
          <div className="space-y-4 font-mono text-xs">
            <div className="p-3 bg-[#020409] rounded border border-slate-800 space-y-1">
              <div className="text-slate-500 font-bold">TARGET ACTION:</div>
              <div className="text-yellow-400 font-bold">POST /api/bank/transfer {`{ amount: $1000, recipient: "attacker" }`}</div>
            </div>

            <div className="p-3 bg-cyber-card rounded border border-slate-800 space-y-1">
              <div className="text-slate-500 font-bold">CSRF TOKEN INCLUDED:</div>
              <div className="text-white">{protectedMode ? 'csrf_token_8899aabbcc (VALID)' : 'NONE (Missing)'}</div>
            </div>

            <CyberButton onClick={handleSimulate} icon={<Play className="w-4 h-4" />}>
              TRIGGER CROSS-SITE REQUEST
            </CyberButton>
          </div>
        </CyberCard>

        <CyberCard title="Server Request Evaluation" icon={<ArrowRight className="w-5 h-5" />}>
          <div className="space-y-4 font-mono text-xs">
            {executed ? (
              <div className={`p-4 rounded-xl border ${
                !protectedMode ? 'bg-red-500/20 border-red-500/50 text-red-300' : 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
              }`}>
                <div className="font-bold text-sm mb-1">
                  {!protectedMode ? '⚠️ ATTACK SUCCESSFUL: FORGED TRANSACTION EXECUTED!' : '🛡️ BLOCKED: INVALID/MISSING CSRF TOKEN!'}
                </div>
                <p className="leading-relaxed">
                  {!protectedMode
                    ? "Because ambient session cookies were automatically sent by the browser without CSRF token verification, the server authorized the unauthorized request!"
                    : "The server rejected the transaction because the malicious origin site could not read or attach the valid secret Anti-CSRF token."}
                </p>
              </div>
            ) : (
              <div className="p-8 text-center text-slate-500">
                Click "TRIGGER CROSS-SITE REQUEST" to evaluate server validation response.
              </div>
            )}
          </div>
        </CyberCard>
      </div>

      <div className="glass-panel p-6 rounded-xl flex items-center justify-between">
        <div>
          <h3 className="font-mono font-bold text-white text-lg">Lab Complete (+150 XP)</h3>
          <p className="text-xs text-slate-400">Take the assessment quiz to test your CSRF knowledge.</p>
        </div>
        <CyberButton variant="success" onClick={handleFinish}>
          TAKE ASSESSMENT QUIZ
        </CyberButton>
      </div>
    </div>
  );
};
