import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, XCircle, Mail, AlertTriangle, Play } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { useGame } from '../context/GameContext';

interface EmailChallenge {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  body: string;
  attachment?: string;
  isPhishing: boolean;
  warningSigns: string[];
}

const PHISHING_CHALLENGES: EmailChallenge[] = [
  {
    id: '1',
    senderName: 'Security Team Urgent',
    senderEmail: 'security@verify-account-update-portal-99.com',
    subject: 'URGENT: Your Account will be Suspended in 2 Hours!',
    body: 'Dear customer, We detected suspicious activity. You must immediately verify your password at http://login-secure-auth-gateway.com or access will be permanently revoked.',
    attachment: 'Account_Verification_Form.scr',
    isPhishing: true,
    warningSigns: [
      'Spoofed domain (verify-account-update-portal-99.com)',
      'Extreme urgency & threat of account suspension',
      'Suspicious HTTP link pointing to third-party domain',
      'Executable file attachment (.scr extension)'
    ]
  },
  {
    id: '2',
    senderName: 'GitHub System',
    senderEmail: 'noreply@github.com',
    subject: '[GitHub] Security Advisory Notification',
    body: 'A security vulnerability was discovered in a dependency used by your repository. Review details inside your GitHub dashboard.',
    isPhishing: false,
    warningSigns: ['Official domain (github.com)', 'No urgent threats or credentials requested']
  }
];

export const PhishingLab: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { completeLab } = useGame();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userChoice, setUserChoice] = useState<boolean | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const email = PHISHING_CHALLENGES[currentIdx];

  const handleAnswer = (choice: boolean) => {
    setUserChoice(choice);
    setShowExplanation(true);
  };

  const handleNext = () => {
    setUserChoice(null);
    setShowExplanation(false);
    if (currentIdx < PHISHING_CHALLENGES.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      completeLab('phishing', 150);
      onNavigate('/quiz');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)]">
        <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-2 font-mono font-bold text-sm">
          <ShieldAlert className="w-5 h-5" />
          <span>SANDBOXED_LAB // PHISHING_DETECTION_V6</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white mb-2">
          Phishing Email Inspection & Domain Verification
        </h1>
        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          Inspect email display headers, verify sender domain authenticity, detect urgent call-to-actions, and flag suspicious link payloads.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <CyberCard title={`Simulated Email Inspection (#${currentIdx + 1})`} icon={<Mail className="w-5 h-5" />}>
          <div className="space-y-4 font-mono text-xs">
            <div className="p-3 bg-[#020409] rounded border border-slate-800 space-y-1">
              <div><span className="text-slate-500 font-bold">FROM:</span> <span className="text-white">{email.senderName} &lt;{email.senderEmail}&gt;</span></div>
              <div><span className="text-slate-500 font-bold">SUBJECT:</span> <span className="text-yellow-400 font-bold">{email.subject}</span></div>
              {email.attachment && (
                <div><span className="text-slate-500 font-bold">ATTACHMENT:</span> <span className="text-red-400">{email.attachment}</span></div>
              )}
            </div>

            <div className="p-4 bg-cyber-card rounded border border-slate-800 text-slate-200 leading-relaxed font-sans text-sm">
              {email.body}
            </div>

            {!showExplanation ? (
              <div className="pt-2 flex items-center space-x-4">
                <CyberButton variant="danger" onClick={() => handleAnswer(true)}>
                  ⚠️ IS PHISHING
                </CyberButton>
                <CyberButton variant="success" onClick={() => handleAnswer(false)}>
                  🛡️ LEGITIMATE EMAIL
                </CyberButton>
              </div>
            ) : (
              <CyberButton variant="primary" onClick={handleNext}>
                {currentIdx < PHISHING_CHALLENGES.length - 1 ? 'NEXT EMAIL CHALLENGE' : 'FINISH LAB & TAKE QUIZ'}
              </CyberButton>
            )}
          </div>
        </CyberCard>

        <CyberCard title="Header Analysis & Indicators" icon={<AlertTriangle className="w-5 h-5" />}>
          {showExplanation ? (
            <div className="space-y-4 font-mono text-xs">
              <div className={`p-4 rounded-xl border ${
                userChoice === email.isPhishing
                  ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                  : 'bg-red-500/20 border-red-500/50 text-red-300'
              }`}>
                <div className="font-bold text-sm mb-1">
                  {userChoice === email.isPhishing ? '✅ CORRECT ASSESSMENT!' : '❌ INCORRECT ASSESSMENT!'}
                </div>
                <p>
                  This message is {email.isPhishing ? 'a PHISHING ATTACK' : 'a LEGITIMATE EMAIL'}.
                </p>
              </div>

              <div className="space-y-2">
                <span className="text-slate-400 font-bold">WARNING SIGN BREAKDOWN:</span>
                {email.warningSigns.map((sign, idx) => (
                  <div key={idx} className="p-3 bg-cyber-card rounded border border-slate-800 text-slate-300">
                    • {sign}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-500 font-mono text-xs">
              Inspect the email headers on the left and select whether it is Phishing or Legitimate.
            </div>
          )}
        </CyberCard>
      </div>
    </div>
  );
};
