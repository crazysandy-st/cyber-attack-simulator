import React, { useState } from 'react';
import { Key, ShieldCheck, ShieldAlert, Cpu, Play, Check, X, RefreshCw } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { useGame } from '../context/GameContext';
import { useSound } from '../context/SoundContext';

export const PasswordSecurityLab: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { completeLab } = useGame();
  const { playSimulationStarted } = useSound();

  const [password, setPassword] = useState("CyberShield2026!");
  const [isSimulatingCrack, setIsSimulatingCrack] = useState(false);
  const [candidateAttempt, setCandidateAttempt] = useState("aaaaaa");

  const analyzePassword = (pwd: string) => {
    const checks = {
      length: pwd.length >= 12,
      uppercase: /[A-Z]/.test(pwd),
      lowercase: /[a-z]/.test(pwd),
      numbers: /[0-9]/.test(pwd),
      symbols: /[^A-Za-z0-9]/.test(pwd),
      noCommon: !['123456', 'password', 'admin', 'qwerty', '123456789'].includes(pwd.toLowerCase()),
    };

    let score = 0;
    if (pwd.length >= 8) score += 1;
    if (checks.length) score += 1;
    if (checks.uppercase && checks.lowercase) score += 1;
    if (checks.numbers && checks.symbols) score += 1;
    if (checks.noCommon) score += 1;

    let label: 'Very Weak' | 'Weak' | 'Medium' | 'Strong' | 'Very Strong' = 'Very Weak';
    let timeEstimate = 'Seconds';

    if (score <= 1) { label = 'Very Weak'; timeEstimate = 'Instant (< 1 second)'; }
    else if (score === 2) { label = 'Weak'; timeEstimate = '3 minutes'; }
    else if (score === 3) { label = 'Medium'; timeEstimate = '4 days'; }
    else if (score === 4) { label = 'Strong'; timeEstimate = '12 years'; }
    else { label = 'Very Strong'; timeEstimate = '84,000 centuries'; }

    // Entropy calculation approximation: E = L * log2(R)
    let range = 0;
    if (checks.lowercase) range += 26;
    if (checks.uppercase) range += 26;
    if (checks.numbers) range += 10;
    if (checks.symbols) range += 32;

    const entropy = range > 0 ? Math.round(pwd.length * Math.log2(range)) : 0;

    return { checks, score, label, timeEstimate, entropy };
  };

  const analysis = analyzePassword(password);

  const startCrackSimulation = () => {
    playSimulationStarted();
    setIsSimulatingCrack(true);

    const candidates = ['aaaaaa', 'aaaaba', 'aaaabb', 'admin', '123456', 'pass12', 'testing...', 'CRACKED/DEFENDED!'];
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < candidates.length) {
        setCandidateAttempt(candidates[idx]);
        idx++;
      } else {
        clearInterval(interval);
        setIsSimulatingCrack(false);
      }
    }, 250);
  };

  const handleFinish = () => {
    completeLab('password-security', 150);
    onNavigate('/quiz');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 font-sans">
      {/* Header */}
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)]">
        <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-2 font-mono font-bold text-sm">
          <Key className="w-5 h-5" />
          <span>SANDBOXED_LAB // PASSWORD_ENTROPY_V3</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white mb-2">
          Password Complexity, Entropy & Hash Security
        </h1>
        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          Analyze password character diversity, calculate bit entropy, visualize synthetic candidate attempt speeds, and understand how salted key-derivation algorithms (Argon2id, bcrypt) prevent offline hash cracking.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Panel A: Password Analyzer Input */}
        <CyberCard title="Educational Password Analyzer" icon={<Key className="w-5 h-5" />}>
          <div className="space-y-4 font-mono text-sm">
            <div>
              <label className="block text-slate-400 mb-1">Enter Test Password:</label>
              <input
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-cyber-card border border-slate-700 rounded p-3 text-white font-mono text-base focus:border-[var(--cyber-primary)] focus:outline-none"
              />
              <div className="mt-1 text-[11px] text-slate-500">
                🔒 Privacy Guarantee: Passwords are analyzed purely locally inside client memory and NEVER stored or transmitted.
              </div>
            </div>

            {/* Diversity Checklist */}
            <div className="space-y-2 pt-2 text-xs">
              <div className="text-slate-400 font-bold">COMPLEXITY CRITERIA:</div>
              <div className="grid grid-cols-2 gap-2">
                <div className={`flex items-center space-x-2 ${analysis.checks.length ? 'text-emerald-400' : 'text-slate-500'}`}>
                  {analysis.checks.length ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                  <span>12+ Characters</span>
                </div>
                <div className={`flex items-center space-x-2 ${analysis.checks.uppercase ? 'text-emerald-400' : 'text-slate-500'}`}>
                  {analysis.checks.uppercase ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                  <span>Uppercase (A-Z)</span>
                </div>
                <div className={`flex items-center space-x-2 ${analysis.checks.lowercase ? 'text-emerald-400' : 'text-slate-500'}`}>
                  {analysis.checks.lowercase ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                  <span>Lowercase (a-z)</span>
                </div>
                <div className={`flex items-center space-x-2 ${analysis.checks.numbers ? 'text-emerald-400' : 'text-slate-500'}`}>
                  {analysis.checks.numbers ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                  <span>Numbers (0-9)</span>
                </div>
                <div className={`flex items-center space-x-2 ${analysis.checks.symbols ? 'text-emerald-400' : 'text-slate-500'}`}>
                  {analysis.checks.symbols ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                  <span>Symbols (!@#$)</span>
                </div>
                <div className={`flex items-center space-x-2 ${analysis.checks.noCommon ? 'text-emerald-400' : 'text-slate-500'}`}>
                  {analysis.checks.noCommon ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                  <span>No Common Dictionary Word</span>
                </div>
              </div>
            </div>
          </div>
        </CyberCard>

        {/* Panel B: Score & Entropy Rating */}
        <CyberCard title="Entropy & Resistance Rating" icon={<Cpu className="w-5 h-5" />}>
          <div className="space-y-5 font-mono text-xs">
            {/* Strength Level Gauge */}
            <div className="p-4 rounded-xl bg-[#050A12] border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-bold">STRENGTH LEVEL:</span>
                <span className={`font-extrabold text-sm px-3 py-1 rounded ${
                  analysis.score <= 2 ? 'bg-red-500/20 text-red-400 border border-red-500/40' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                }`}>
                  {analysis.label.toUpperCase()}
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    analysis.score <= 2 ? 'bg-red-500' : analysis.score <= 3 ? 'bg-amber-500' : 'bg-[#00FF66]'
                  }`}
                  style={{ width: `${(analysis.score / 5) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Entropy metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-[#020409] rounded border border-slate-800">
                <div className="text-slate-500 text-[10px]">CALCULATED ENTROPY</div>
                <div className="text-lg font-bold text-[var(--cyber-primary)]">{analysis.entropy} bits</div>
              </div>

              <div className="p-3 bg-[#020409] rounded border border-slate-800">
                <div className="text-slate-500 text-[10px]">RELATIVE CRACK RESISTANCE</div>
                <div className="text-sm font-bold text-white mt-1">{analysis.timeEstimate}</div>
              </div>
            </div>

            {/* Candidate Attempt Simulation */}
            <div className="p-4 rounded-xl bg-cyber-card border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-slate-400">
                <span className="font-bold">SYNTHETIC DICTIONARY ATTEMPT SIMULATOR:</span>
                <CyberButton size="sm" onClick={startCrackSimulation} disabled={isSimulatingCrack}>
                  {isSimulatingCrack ? 'TESTING...' : 'RUN SIMULATION'}
                </CyberButton>
              </div>

              <div className="bg-[#020409] p-3 rounded text-slate-300 flex items-center justify-between">
                <span>Testing Candidate:</span>
                <code className="text-yellow-400 font-bold">{candidateAttempt}</code>
              </div>
            </div>
          </div>
        </CyberCard>
      </div>

      {/* Completion CTA */}
      <div className="glass-panel p-6 rounded-xl flex items-center justify-between">
        <div>
          <h3 className="font-mono font-bold text-white text-lg">Lab Complete (+150 XP)</h3>
          <p className="text-xs text-slate-400">Take the assessment quiz to test your password security knowledge.</p>
        </div>
        <CyberButton variant="success" onClick={handleFinish}>
          TAKE ASSESSMENT QUIZ
        </CyberButton>
      </div>
    </div>
  );
};
