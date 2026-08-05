import React, { useState } from 'react';
import { Database, ShieldCheck, ShieldAlert, Play, CheckCircle2, RefreshCw, HelpCircle, ArrowRight } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { useGame } from '../context/GameContext';
import { useSound } from '../context/SoundContext';

export const SqlInjectionLab: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { completeLab } = useGame();
  const { playSimulationStarted } = useSound();

  const [usernameInput, setUsernameInput] = useState("admin' OR '1'='1");
  const [passwordInput, setPasswordInput] = useState("password123");
  const [mode, setMode] = useState<'VULNERABLE' | 'PARAMETRIZED'>('VULNERABLE');
  const [executed, setExecuted] = useState(false);
  const [step, setStep] = useState<number>(1);

  const handleSimulate = () => {
    playSimulationStarted();
    setExecuted(true);
    setStep(2);
    setTimeout(() => setStep(3), 800);
    setTimeout(() => setStep(4), 1600);
  };

  const handleFinish = () => {
    completeLab('sql-injection', 200);
    onNavigate('/quiz');
  };

  const constructedVulnerableQuery = `SELECT * FROM users WHERE username = '${usernameInput}' AND password = '${passwordInput}';`;
  const constructedSecureQuery = `SELECT * FROM users WHERE username = ? AND password = ?; [BIND: "${usernameInput.replace(/'/g, "''")}", "${passwordInput}"]`;

  const isBypassed = mode === 'VULNERABLE' && (usernameInput.includes("' OR") || usernameInput.includes("' or"));

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 font-sans">
      {/* Header */}
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)]">
        <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-2 font-mono font-bold text-sm">
          <Database className="w-5 h-5" />
          <span>SANDBOXED_LAB // SQL_INJECTION_V1</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white mb-2">
          SQL Injection & Parameterized Query Defense
        </h1>
        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          Learn how unsafe string concatenation alters SQL query syntax logic, allowing authentication bypasses. Then explore how Prepared Statements and Parameterized Queries prevent query manipulation.
        </p>
      </div>

      {/* Mode Selector Toggle */}
      <div className="flex items-center space-x-4 bg-[#050A12] p-2 rounded-xl border border-slate-800 font-mono text-sm">
        <button
          onClick={() => { setMode('VULNERABLE'); setExecuted(false); setStep(1); }}
          className={`flex-1 py-2.5 rounded-lg flex items-center justify-center space-x-2 transition-all ${
            mode === 'VULNERABLE' ? 'bg-red-500/20 text-red-400 border border-red-500/50 shadow-[0_0_10px_rgba(255,51,68,0.3)]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>Vulnerable Concatenation Mode</span>
        </button>

        <button
          onClick={() => { setMode('PARAMETRIZED'); setExecuted(false); setStep(1); }}
          className={`flex-1 py-2.5 rounded-lg flex items-center justify-center space-x-2 transition-all ${
            mode === 'PARAMETRIZED' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-[0_0_10px_rgba(0,255,102,0.3)]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Secure Parameterized Query Mode</span>
        </button>
      </div>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Panel A: Mock Login Form */}
        <CyberCard title="Mock Application Form" icon={<Database className="w-5 h-5" />}>
          <div className="space-y-4 font-mono text-sm">
            <div>
              <label className="block text-slate-400 mb-1">Username Input:</label>
              <input
                type="text"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                className="w-full bg-cyber-card border border-slate-700 rounded p-2.5 text-white font-mono focus:border-[var(--cyber-primary)] focus:outline-none"
              />
              <div className="mt-1 text-[11px] text-slate-500">
                Preset payload: <button onClick={() => setUsernameInput("admin' OR '1'='1")} className="text-[var(--cyber-primary)] underline font-bold">admin' OR '1'='1</button>
              </div>
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Password Input:</label>
              <input
                type="text"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full bg-cyber-card border border-slate-700 rounded p-2.5 text-white font-mono focus:border-[var(--cyber-primary)] focus:outline-none"
              />
            </div>

            <div className="pt-2 flex items-center space-x-3">
              <CyberButton onClick={handleSimulate} icon={<Play className="w-4 h-4" />}>
                EXECUTE SIMULATION
              </CyberButton>

              <button
                onClick={() => { setUsernameInput("admin"); setPasswordInput("password123"); setExecuted(false); setStep(1); }}
                className="p-2.5 rounded bg-slate-800 text-slate-400 hover:text-white"
                title="Reset Inputs"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </CyberCard>

        {/* Panel B: Step-by-Step Visualization */}
        <CyberCard title="Query Processing AST Pipeline" icon={<ArrowRight className="w-5 h-5" />}>
          <div className="space-y-4 font-mono text-xs">
            {/* Step 1: User Input */}
            <div className={`p-3 rounded border ${step >= 1 ? 'bg-cyber-card border-slate-700' : 'opacity-40 border-slate-800'}`}>
              <div className="text-slate-400 mb-1 font-bold">1. USER INPUT RECEIVED</div>
              <div className="text-white bg-[#020409] p-2 rounded truncate">
                User: "{usernameInput}" | Pass: "{passwordInput}"
              </div>
            </div>

            {/* Step 2: Constructed Query */}
            <div className={`p-3 rounded border ${step >= 2 ? 'bg-cyber-card border-slate-700' : 'opacity-40 border-slate-800'}`}>
              <div className="text-slate-400 mb-1 font-bold">2. QUERY CONSTRUCTED IN APPLICATION</div>
              <div className="text-yellow-400 bg-[#020409] p-2 rounded whitespace-pre-wrap font-mono">
                {mode === 'VULNERABLE' ? constructedVulnerableQuery : constructedSecureQuery}
              </div>
            </div>

            {/* Step 3: Result & Logic Evaluation */}
            {executed && step >= 4 && (
              <div className={`p-4 rounded-xl border ${
                isBypassed
                  ? 'bg-red-500/15 border-red-500/60 text-red-300'
                  : 'bg-emerald-500/15 border-emerald-500/60 text-emerald-300'
              }`}>
                <div className="font-bold text-sm mb-1">
                  {isBypassed ? '⚠️ ATTACK SUCCESSFUL: AUTHENTICATION BYPASSED!' : '🛡️ SECURE: QUERY LOGIC PROTECTED!'}
                </div>
                <p className="leading-relaxed">
                  {isBypassed
                    ? "The injected payload \"' OR '1'='1\" altered the SQL AST boolean logic. Since '1'='1' is always true, the database evaluated the query as true and granted unauthorized admin access!"
                    : "The query placeholder (?) treats the input strictly as a literal string parameter rather than executable SQL code, preventing SQL injection."}
                </p>
              </div>
            )}
          </div>
        </CyberCard>
      </div>

      {/* Side-by-Side Code Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-5 rounded-xl border border-red-500/40">
          <h3 className="font-mono font-bold text-red-400 mb-2 flex items-center space-x-2">
            <ShieldAlert className="w-4 h-4" />
            <span>Vulnerable Code (String Concatenation)</span>
          </h3>
          <pre className="bg-[#020409] p-3 rounded text-xs text-red-300 font-mono overflow-x-auto">
            {`// UNSAFE: Direct string interpolation
const query = "SELECT * FROM users WHERE user='" + username + "' AND pass='" + password + "'";
db.query(query);`}
          </pre>
        </div>

        <div className="glass-panel p-5 rounded-xl border border-emerald-500/40">
          <h3 className="font-mono font-bold text-emerald-400 mb-2 flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Secure Code (Parameterized Query)</span>
          </h3>
          <pre className="bg-[#020409] p-3 rounded text-xs text-emerald-300 font-mono overflow-x-auto">
            {`// SAFE: Parameterized prepared statement
const query = "SELECT * FROM users WHERE user = ? AND pass = ?";
db.query(query, [username, password]);`}
          </pre>
        </div>
      </div>

      {/* Completion CTA */}
      <div className="glass-panel p-6 rounded-xl flex items-center justify-between">
        <div>
          <h3 className="font-mono font-bold text-white text-lg">Lab Complete (+200 XP)</h3>
          <p className="text-xs text-slate-400">Take the assessment quiz to test your SQL injection defense knowledge.</p>
        </div>
        <CyberButton variant="success" onClick={handleFinish}>
          TAKE ASSESSMENT QUIZ
        </CyberButton>
      </div>
    </div>
  );
};
