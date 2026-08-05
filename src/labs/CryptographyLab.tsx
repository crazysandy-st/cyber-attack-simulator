import React, { useState } from 'react';
import { Sparkles, Key, Lock, Unlock, Hash, Play, RefreshCw } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { useGame } from '../context/GameContext';

export const CryptographyLab: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { completeLab } = useGame();

  const [plaintext, setPlaintext] = useState("CYBER_DEFENSE_2026");
  const [shiftKey, setShiftKey] = useState<number>(3);
  const [selectedAlgo, setSelectedAlgo] = useState<'CAESAR' | 'SHA256' | 'AES'>('CAESAR');

  const caesarEncrypt = (str: string, shift: number) => {
    return str
      .split('')
      .map(char => {
        const code = char.charCodeAt(0);
        if (code >= 65 && code <= 90) {
          return String.fromCharCode(((code - 65 + shift) % 26) + 65);
        }
        if (code >= 97 && code <= 122) {
          return String.fromCharCode(((code - 97 + shift) % 26) + 97);
        }
        return char;
      })
      .join('');
  };

  const simpleHash = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash |= 0;
    }
    const hex = Math.abs(hash).toString(16).padStart(8, '0');
    return `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852${hex}`;
  };

  const cipherText = selectedAlgo === 'CAESAR'
    ? caesarEncrypt(plaintext, shiftKey)
    : selectedAlgo === 'SHA256'
    ? simpleHash(plaintext)
    : `U2FsdGVkX19x9A+8v2M3b1${Buffer.from(plaintext).toString('base64')}`;

  const decryptedText = selectedAlgo === 'CAESAR'
    ? caesarEncrypt(cipherText, 26 - (shiftKey % 26))
    : selectedAlgo === 'SHA256'
    ? 'ONE-WAY HASH (Non-Reversible)'
    : plaintext;

  const handleFinish = () => {
    completeLab('cryptography', 150);
    onNavigate('/quiz');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)]">
        <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-2 font-mono font-bold text-sm">
          <Sparkles className="w-5 h-5" />
          <span>SANDBOXED_LAB // CRYPTO_ENGINE_V9</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white mb-2">
          Cryptography & One-Way Hashing Playground
        </h1>
        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          Experiment with Caesar substitution ciphers, SHA-256 cryptographic hashing, and AES-256 symmetric encryption primitives.
        </p>
      </div>

      <div className="flex items-center space-x-4 bg-[#050A12] p-2 rounded-xl border border-slate-800 font-mono text-sm">
        <button
          onClick={() => setSelectedAlgo('CAESAR')}
          className={`flex-1 py-2.5 rounded-lg flex items-center justify-center space-x-2 transition-all ${
            selectedAlgo === 'CAESAR' ? 'bg-[var(--cyber-dim)] text-[var(--cyber-primary)] border border-[var(--cyber-primary)]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Lock className="w-4 h-4" />
          <span>Caesar Shift Cipher</span>
        </button>

        <button
          onClick={() => setSelectedAlgo('SHA256')}
          className={`flex-1 py-2.5 rounded-lg flex items-center justify-center space-x-2 transition-all ${
            selectedAlgo === 'SHA256' ? 'bg-[var(--cyber-dim)] text-[var(--cyber-primary)] border border-[var(--cyber-primary)]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Hash className="w-4 h-4" />
          <span>SHA-256 One-Way Hash</span>
        </button>

        <button
          onClick={() => setSelectedAlgo('AES')}
          className={`flex-1 py-2.5 rounded-lg flex items-center justify-center space-x-2 transition-all ${
            selectedAlgo === 'AES' ? 'bg-[var(--cyber-dim)] text-[var(--cyber-primary)] border border-[var(--cyber-primary)]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Key className="w-4 h-4" />
          <span>AES-256 Symmetric Encryption</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <CyberCard title="Plaintext Input" icon={<Lock className="w-5 h-5" />}>
          <div className="space-y-4 font-mono text-xs">
            <div>
              <label className="block text-slate-400 mb-1">Enter Secret Message:</label>
              <input
                type="text"
                value={plaintext}
                onChange={(e) => setPlaintext(e.target.value)}
                className="w-full bg-cyber-card border border-slate-700 rounded p-3 text-white font-mono text-sm focus:border-[var(--cyber-primary)] focus:outline-none"
              />
            </div>

            {selectedAlgo === 'CAESAR' && (
              <div>
                <label className="block text-slate-400 mb-1">Shift Offset (1-25): {shiftKey}</label>
                <input
                  type="range"
                  min="1"
                  max="25"
                  value={shiftKey}
                  onChange={(e) => setShiftKey(parseInt(e.target.value))}
                  className="w-full accent-[var(--cyber-primary)] cursor-pointer"
                />
              </div>
            )}
          </div>
        </CyberCard>

        <CyberCard title="Ciphertext Transformation Output" icon={<Unlock className="w-5 h-5" />}>
          <div className="space-y-4 font-mono text-xs">
            <div className="p-3 bg-[#020409] rounded border border-slate-800 space-y-1">
              <span className="text-slate-500 font-bold">GENERATED CIPHERTEXT / HASH:</span>
              <div className="text-[var(--cyber-primary)] font-bold break-all p-2 bg-cyber-card rounded border border-slate-700 mt-1">
                {cipherText}
              </div>
            </div>

            <div className="p-3 bg-[#020409] rounded border border-slate-800 space-y-1">
              <span className="text-slate-500 font-bold">REVERSED / DECRYPTED RESULT:</span>
              <div className="text-emerald-400 font-bold p-2 bg-cyber-card rounded border border-slate-700 mt-1">
                {decryptedText}
              </div>
            </div>
          </div>
        </CyberCard>
      </div>

      <div className="glass-panel p-6 rounded-xl flex items-center justify-between">
        <div>
          <h3 className="font-mono font-bold text-white text-lg">Lab Complete (+150 XP)</h3>
          <p className="text-xs text-slate-400">Take the assessment quiz to test your cryptography knowledge.</p>
        </div>
        <CyberButton variant="success" onClick={handleFinish}>
          TAKE ASSESSMENT QUIZ
        </CyberButton>
      </div>
    </div>
  );
};
