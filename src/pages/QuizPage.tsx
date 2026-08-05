import React, { useState } from 'react';
import { Award, CheckCircle2, XCircle, RefreshCw, HelpCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { useGame } from '../context/GameContext';
import { QuizQuestion } from '../types';

const SAMPLE_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What is the primary mechanism for preventing SQL Injection vulnerabilities?',
    options: [
      'Using unsafe string concatenation',
      'Using Prepared Statements and Parameterized Queries',
      'Using client-side JavaScript validation only',
      'Disabling database indexes'
    ],
    correctIndex: 1,
    explanation: 'Parameterized queries separate SQL execution logic from user input data, ensuring raw input cannot modify the query syntax AST.'
  },
  {
    id: 'q2',
    question: 'How does Context-Aware Output Encoding defend against Cross-Site Scripting (XSS)?',
    options: [
      'It converts executable HTML characters into safe entity representations (&lt;, &gt;)',
      'It encrypts database tables using AES-256',
      'It blocks all HTTP GET requests',
      'It disables CSS stylesheets'
    ],
    correctIndex: 0,
    explanation: 'Output encoding ensures client web browsers parse input as safe text data rather than executable script tags.'
  },
  {
    id: 'q3',
    question: 'Which password hashing approach is recommended for secure credential storage?',
    options: [
      'Storing raw MD5 hashes without salt',
      'Storing Base64 encoded strings',
      'Using salted key-derivation algorithms like Argon2id or bcrypt',
      'Storing plaintext passwords in memory'
    ],
    correctIndex: 2,
    explanation: 'Argon2id and bcrypt use per-user salts and configurable work factors to make offline dictionary/rainbow-table cracking computationally infeasible.'
  },
  {
    id: 'q4',
    question: 'What is the role of an Anti-CSRF token?',
    options: [
      'It encrypts wireless Wi-Fi signals',
      'It ensures requests originate from authorized user interfaces by attaching a secret unpredictable token',
      'It speeds up database queries',
      'It replaces HTTPS certificates'
    ],
    correctIndex: 1,
    explanation: 'Anti-CSRF tokens prevent third-party malicious websites from forging state-changing HTTP requests on behalf of authenticated users.'
  }
];

export const QuizPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { addXp, unlockAchievement } = useGame();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [qId: string]: number }>({});
  const [submitted, setSubmitted] = useState(false);

  const q = SAMPLE_QUIZ_QUESTIONS[currentIdx];

  const handleSelect = (optIdx: number) => {
    if (submitted) return;
    setSelectedAnswers(prev => ({ ...prev, [q.id]: optIdx }));
  };

  const calculateScore = () => {
    let score = 0;
    SAMPLE_QUIZ_QUESTIONS.forEach(q => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        score++;
      }
    });
    return score;
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const score = calculateScore();
    const pct = Math.round((score / SAMPLE_QUIZ_QUESTIONS.length) * 100);
    const xpReward = score * 50;

    addXp(xpReward, `Completed Quiz (${pct}%)`);
    if (pct === 100) {
      unlockAchievement('ach_quiz_champ');
    }
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSubmitted(false);
    setCurrentIdx(0);
  };

  const score = calculateScore();
  const percentage = Math.round((score / SAMPLE_QUIZ_QUESTIONS.length) * 100);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)]">
        <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-2 font-mono font-bold text-sm">
          <Award className="w-5 h-5" />
          <span>KNOWLEDGE_ASSESSMENT // SECURITY_QUIZ</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white mb-2">
          Cybersecurity Assessment Quiz Engine
        </h1>
        <p className="text-sm text-slate-300">
          Test your understanding of web security, input sanitization, networking, and defensive controls.
        </p>
      </div>

      {!submitted ? (
        <CyberCard title={`Question ${currentIdx + 1} of ${SAMPLE_QUIZ_QUESTIONS.length}`} icon={<HelpCircle className="w-5 h-5" />}>
          <div className="space-y-6 font-mono text-sm">
            {/* Progress bar */}
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-[var(--cyber-primary)] transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / SAMPLE_QUIZ_QUESTIONS.length) * 100}%` }}
              ></div>
            </div>

            <div className="text-base font-bold text-white font-sans">{q.question}</div>

            {/* Options */}
            <div className="space-y-3 font-sans text-sm">
              {q.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between ${
                    selectedAnswers[q.id] === idx
                      ? 'bg-[var(--cyber-dim)] border-[var(--cyber-primary)] text-white shadow-[0_0_10px_var(--cyber-dim)] font-semibold'
                      : 'bg-cyber-card border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <span>{opt}</span>
                  <span className="w-5 h-5 rounded-full border border-slate-700 flex items-center justify-center text-xs font-mono">
                    {String.fromCharCode(65 + idx)}
                  </span>
                </button>
              ))}
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <button
                onClick={() => setCurrentIdx(Math.max(0, currentIdx - 1))}
                disabled={currentIdx === 0}
                className="px-4 py-2 rounded bg-slate-800 text-slate-400 hover:text-white disabled:opacity-30"
              >
                Previous
              </button>

              {currentIdx < SAMPLE_QUIZ_QUESTIONS.length - 1 ? (
                <CyberButton onClick={() => setCurrentIdx(currentIdx + 1)}>
                  Next Question
                </CyberButton>
              ) : (
                <CyberButton variant="success" onClick={handleSubmit}>
                  SUBMIT ASSESSMENT
                </CyberButton>
              )}
            </div>
          </div>
        </CyberCard>
      ) : (
        /* Quiz Results Card */
        <CyberCard title="Assessment Results" icon={<ShieldCheck className="w-5 h-5" />}>
          <div className="space-y-6 font-mono text-sm">
            <div className="p-6 rounded-xl bg-[#050A12] border border-slate-800 text-center space-y-2">
              <div className="text-4xl font-extrabold text-[var(--cyber-primary)] text-cyber-glow">
                {score} / {SAMPLE_QUIZ_QUESTIONS.length} ({percentage}%)
              </div>
              <div className="text-sm font-bold text-white">
                {percentage >= 75 ? '🎉 ASSESSMENT PASSED! EXCELLENT DEFENSIVE KNOWLEDGE.' : 'KEEP LEARNING & RETRY LAB SIMULATIONS.'}
              </div>
              <div className="text-xs text-[var(--cyber-primary)]">+ {score * 50} XP EARNED</div>
            </div>

            <div className="space-y-4">
              <span className="text-slate-400 font-bold block">QUESTION REVIEW & EXPLANATIONS:</span>
              {SAMPLE_QUIZ_QUESTIONS.map((item, idx) => {
                const isCorrect = selectedAnswers[item.id] === item.correctIndex;
                return (
                  <div key={item.id} className="p-4 rounded-xl bg-cyber-card border border-slate-800 space-y-2 font-sans text-xs">
                    <div className="flex items-center justify-between font-mono font-bold">
                      <span className="text-white">Q{idx + 1}: {item.question}</span>
                      <span className={isCorrect ? 'text-emerald-400' : 'text-red-400'}>
                        {isCorrect ? 'Correct ✓' : 'Incorrect ✗'}
                      </span>
                    </div>
                    <div className="text-slate-400 leading-relaxed font-mono text-[11px] pt-1 border-t border-slate-800">
                      💡 {item.explanation}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center space-x-4 pt-4">
              <CyberButton onClick={handleReset} icon={<RefreshCw className="w-4 h-4" />}>
                RETRY ASSESSMENT
              </CyberButton>

              <CyberButton variant="outline" onClick={() => onNavigate('/dashboard')}>
                RETURN TO DASHBOARD
              </CyberButton>
            </div>
          </div>
        </CyberCard>
      )}
    </div>
  );
};
