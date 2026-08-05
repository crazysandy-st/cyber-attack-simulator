import React, { useState } from 'react';
import { Code, ShieldCheck, ShieldAlert, Play, RefreshCw, Eye } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { useGame } from '../context/GameContext';
import { useSound } from '../context/SoundContext';

export const XssLab: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { completeLab } = useGame();
  const { playSimulationStarted } = useSound();

  const [commentInput, setCommentInput] = useState("<script>alert('Harmless XSS Sandbox Test')</script>");
  const [renderingMode, setRenderingMode] = useState<'UNSAFE' | 'SAFE'>('UNSAFE');
  const [executed, setExecuted] = useState(false);

  const handleSimulate = () => {
    playSimulationStarted();
    setExecuted(true);
  };

  const escapeHtml = (str: string) => {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };

  const handleFinish = () => {
    completeLab('xss', 200);
    onNavigate('/quiz');
  };

  const containsScript = commentInput.toLowerCase().includes('<script>') || commentInput.toLowerCase().includes('onerror=');

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 font-sans">
      {/* Header */}
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)]">
        <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-2 font-mono font-bold text-sm">
          <Code className="w-5 h-5" />
          <span>SANDBOXED_LAB // XSS_V2</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white mb-2">
          Cross-Site Scripting (XSS) & HTML Encoding Sandbox
        </h1>
        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          Explore how unescaped HTML user input leads to script execution in client browsers. Learn how Context-Aware Output Encoding and Content Security Policy (CSP) render input safely.
        </p>
      </div>

      {/* Mode Selector */}
      <div className="flex items-center space-x-4 bg-[#050A12] p-2 rounded-xl border border-slate-800 font-mono text-sm">
        <button
          onClick={() => { setRenderingMode('UNSAFE'); setExecuted(false); }}
          className={`flex-1 py-2.5 rounded-lg flex items-center justify-center space-x-2 transition-all ${
            renderingMode === 'UNSAFE' ? 'bg-red-500/20 text-red-400 border border-red-500/50 shadow-[0_0_10px_rgba(255,51,68,0.3)]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>Unsafe innerHTML Mode</span>
        </button>

        <button
          onClick={() => { setRenderingMode('SAFE'); setExecuted(false); }}
          className={`flex-1 py-2.5 rounded-lg flex items-center justify-center space-x-2 transition-all ${
            renderingMode === 'SAFE' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-[0_0_10px_rgba(0,255,102,0.3)]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Safe Encoded textContent Mode</span>
        </button>
      </div>

      {/* Interactive Input & Preview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <CyberCard title="Comment Box Input Sandbox" icon={<Code className="w-5 h-5" />}>
          <div className="space-y-4 font-mono text-sm">
            <div>
              <label className="block text-slate-400 mb-1">HTML Comment Payload:</label>
              <textarea
                rows={4}
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                className="w-full bg-cyber-card border border-slate-700 rounded p-2.5 text-white font-mono focus:border-[var(--cyber-primary)] focus:outline-none"
              />
              <div className="mt-2 text-[11px] text-slate-500 flex items-center space-x-2">
                <span>Preset payloads:</span>
                <button onClick={() => setCommentInput("<script>alert('Session Stolen')</script>")} className="text-[var(--cyber-primary)] underline">
                  &lt;script&gt;
                </button>
                <button onClick={() => setCommentInput("<img src=x onerror=alert('DOM XSS')>")} className="text-[var(--cyber-primary)] underline">
                  &lt;img onerror&gt;
                </button>
              </div>
            </div>

            <div className="pt-2 flex items-center space-x-3">
              <CyberButton onClick={handleSimulate} icon={<Play className="w-4 h-4" />}>
                TEST RENDERING
              </CyberButton>
            </div>
          </div>
        </CyberCard>

        <CyberCard title="Browser DOM Rendering Preview" icon={<Eye className="w-5 h-5" />}>
          <div className="space-y-4 font-mono text-xs">
            <div className="p-3 bg-[#020409] rounded border border-slate-800 text-slate-300">
              <div className="text-slate-500 mb-1 font-bold">RAW INPUT TRANSMITTED:</div>
              <code>{commentInput}</code>
            </div>

            {executed && (
              <div className="space-y-3">
                <div className="text-slate-400 font-bold">PARSED BROWSER OUTPUT:</div>
                <div className={`p-4 rounded-xl border min-h-[100px] ${
                  renderingMode === 'UNSAFE' && containsScript
                    ? 'bg-red-500/10 border-red-500/60 text-red-300'
                    : 'bg-emerald-500/10 border-emerald-500/60 text-emerald-300'
                }`}>
                  {renderingMode === 'UNSAFE' ? (
                    <div>
                      {containsScript && (
                        <div className="mb-2 p-2 rounded bg-red-500/20 text-red-400 font-bold border border-red-500/40">
                          🚨 ALERT SIMULATION TRIGGERED: Inline Script Tag Parsed & Executed!
                        </div>
                      )}
                      <div className="text-slate-200">{commentInput}</div>
                    </div>
                  ) : (
                    <div>
                      <div className="mb-2 p-2 rounded bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/40">
                        🛡️ ENCODED OUTPUT: HTML Entities Rendered as Inactive Plain Text.
                      </div>
                      <div className="text-slate-200">{escapeHtml(commentInput)}</div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </CyberCard>
      </div>

      {/* Defense Header Info */}
      <div className="glass-panel p-6 rounded-xl border border-[var(--cyber-primary)]/40 space-y-3">
        <h3 className="font-mono font-bold text-white text-base">Key XSS Defensive Controls</h3>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono text-slate-300">
          <li className="p-3 bg-cyber-card rounded border border-slate-800">
            <strong className="text-[var(--cyber-primary)] block mb-1">1. Context-Aware Encoding</strong>
            Escape HTML entities (`&lt;`, `&gt;`, `&quot;`, `&#039;`) before placing data in HTML tags or attributes.
          </li>
          <li className="p-3 bg-cyber-card rounded border border-slate-800">
            <strong className="text-[var(--cyber-primary)] block mb-1">2. Content Security Policy</strong>
            Enforce CSP headers (`script-src 'self'`) to block inline script tags and unauthorized script sources.
          </li>
          <li className="p-3 bg-cyber-card rounded border border-slate-800">
            <strong className="text-[var(--cyber-primary)] block mb-1">3. HttpOnly Cookies</strong>
            Store session tokens in `HttpOnly` cookies to block JavaScript from accessing sensitive token credentials.
          </li>
        </ul>
      </div>

      {/* Completion CTA */}
      <div className="glass-panel p-6 rounded-xl flex items-center justify-between">
        <div>
          <h3 className="font-mono font-bold text-white text-lg">Lab Complete (+200 XP)</h3>
          <p className="text-xs text-slate-400">Take the assessment quiz to test your XSS knowledge.</p>
        </div>
        <CyberButton variant="success" onClick={handleFinish}>
          TAKE ASSESSMENT QUIZ
        </CyberButton>
      </div>
    </div>
  );
};
