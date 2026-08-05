import React, { useState } from 'react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)]">
        <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-2 font-mono font-bold text-sm">
          <Mail className="w-5 h-5" />
          <span>CONTACT_US // FEEDBACK</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white mb-2">
          Contact & Educational Support
        </h1>
      </div>

      <CyberCard title="Send Feedback / Inquiries" icon={<Mail className="w-5 h-5" />}>
        {submitted ? (
          <div className="p-6 rounded-xl bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 text-center font-mono text-sm space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
            <div className="font-bold">Thank you for your message!</div>
            <p className="text-xs text-slate-300">Your educational inquiry has been submitted successfully.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
            <div>
              <label className="block text-slate-400 mb-1">Full Name:</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-cyber-card border border-slate-700 rounded p-2.5 text-white focus:border-[var(--cyber-primary)] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Email Address:</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-cyber-card border border-slate-700 rounded p-2.5 text-white focus:border-[var(--cyber-primary)] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Subject:</label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-cyber-card border border-slate-700 rounded p-2.5 text-white focus:border-[var(--cyber-primary)] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Message:</label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-cyber-card border border-slate-700 rounded p-2.5 text-white focus:border-[var(--cyber-primary)] focus:outline-none"
              />
            </div>

            <CyberButton type="submit" icon={<Send className="w-4 h-4" />}>
              SUBMIT MESSAGE
            </CyberButton>
          </form>
        )}
      </CyberCard>
    </div>
  );
};
