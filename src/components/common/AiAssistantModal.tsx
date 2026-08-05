import React, { useState, useRef, useEffect } from 'react';
import { X, Bot, Send, ShieldCheck, Sparkles } from 'lucide-react';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LOCAL_SECURITY_KB: Array<{ keywords: string[]; answer: string }> = [
  {
    keywords: ['sql', 'injection', 'sqli'],
    answer: 'SQL Injection (SQLi) occurs when unsafe user input is concatenated directly into database query strings. Attackers alter query logic to bypass authentication or extract sensitive data. Defense: Always use Parameterized Queries (Prepared Statements) and Input Validation.'
  },
  {
    keywords: ['xss', 'scripting', 'cross-site'],
    answer: 'Cross-Site Scripting (XSS) happens when untrusted user input is rendered directly into HTML without escaping. Attackers inject malicious JavaScript to steal session tokens or manipulate page contents. Defense: Context-aware Output Encoding, HTML Entity Escaping, and Content Security Policy (CSP).'
  },
  {
    keywords: ['firewall', 'waf', 'packet'],
    answer: 'A Firewall monitors and controls incoming and outgoing network traffic based on predetermined security rules. Web Application Firewalls (WAF) inspect HTTP/S traffic specifically to block payloads like SQLi, XSS, and bot traffic before reaching applications.'
  },
  {
    keywords: ['phishing', 'email', 'spoofing'],
    answer: 'Phishing is a social engineering attack where malicious actors impersonate legitimate organizations via email/SMS to trick users into revealing credentials or installing malware. Defense: Verify domain headers, check for urgency flags, enforce Multi-Factor Authentication (MFA), and perform security awareness training.'
  },
  {
    keywords: ['tls', 'ssl', 'https', 'encryption'],
    answer: 'TLS (Transport Layer Security) encrypts communication between web browsers and servers, preventing Man-In-The-Middle (MITM) eavesdropping and packet tampering over public networks.'
  },
  {
    keywords: ['csrf', 'cross site request'],
    answer: 'Cross-Site Request Forgery (CSRF) tricks an authenticated user browser into making unwanted requests to a vulnerable application. Defense: Anti-CSRF tokens, SameSite cookie policies, and re-authentication for sensitive actions.'
  },
  {
    keywords: ['password', 'hash', 'bcrypt', 'argon2'],
    answer: 'Passwords must NEVER be stored in plaintext. Always use modern key-derivation password hashing algorithms with unique per-user salts, such as Argon2id or bcrypt with appropriate work factors.'
  }
];

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    {
      sender: 'ai',
      text: 'Hello! I am your AI Security Assistant. Ask me any educational question about web application security, cryptography, network protocols, or cyber defense strategies.'
    }
  ]);
  const [query, setQuery] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!isOpen) return null;

  const handleSend = () => {
    if (!query.trim()) return;

    const userText = query.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setQuery('');

    // Query Knowledge Base Fallback
    setTimeout(() => {
      const lower = userText.toLowerCase();
      const match = LOCAL_SECURITY_KB.find(item =>
        item.keywords.some(kw => lower.includes(kw))
      );

      const responseText = match
        ? match.answer
        : `Great cybersecurity question! Regarding "${userText}": In defensive cybersecurity operations, the gold standard principle is defense-in-depth, least privilege, and strict input validation/output encoding across all architecture tiers. Check out our Labs and Prevention Center for detailed interactive demonstrations!`;

      setMessages(prev => [...prev, { sender: 'ai', text: responseText }]);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl glass-panel-glow rounded-xl border border-[var(--cyber-primary)] overflow-hidden shadow-2xl flex flex-col h-[520px]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#050A12] border-b border-slate-800">
          <div className="flex items-center space-x-3 text-[var(--cyber-primary)] font-mono font-bold text-base">
            <div className="p-1.5 rounded-lg bg-[var(--cyber-dim)] border border-[var(--cyber-primary)]/40">
              <Bot className="w-5 h-5 text-[var(--cyber-primary)]" />
            </div>
            <span>AI_SECURITY_ASSISTANT // ED_KNOWLEDGE_BASE</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-[#020409]/90 text-sm">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex items-start space-x-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'ai' && (
                <div className="w-7 h-7 rounded-full bg-[var(--cyber-dim)] border border-[var(--cyber-primary)] flex items-center justify-center text-[var(--cyber-primary)] flex-shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </div>
              )}
              <div
                className={`max-w-[80%] p-3.5 rounded-xl font-sans leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-[var(--cyber-primary)] text-black font-medium'
                    : 'glass-panel text-slate-200 border border-slate-800'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center px-4 py-3 bg-[#050A12] border-t border-slate-800 space-x-2"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask a security question (e.g., 'What is SQL Injection?')..."
            className="flex-1 bg-cyber-card border border-slate-700 rounded-lg px-4 py-2.5 font-mono text-sm text-white focus:outline-none focus:border-[var(--cyber-primary)] placeholder-slate-500"
          />
          <button
            type="submit"
            className="p-2.5 rounded-lg bg-[var(--cyber-primary)] text-black hover:bg-[#00FFFF] transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
