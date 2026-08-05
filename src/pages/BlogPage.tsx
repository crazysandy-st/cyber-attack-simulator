import React from 'react';
import { BookOpen, Calendar, Clock, User, ArrowRight } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { Article } from '../types';

const DEMO_ARTICLES: Article[] = [
  { id: '1', slug: 'understanding-prepared-statements', title: 'Understanding Prepared Statements & AST Query Parsers', category: 'Web Security', readTime: '6 min read', author: 'Alex Mercer', date: 'August 2, 2026', excerpt: 'Deep dive into database query compilation trees and how parameter binding eliminates SQL injection.', content: '' },
  { id: '2', slug: 'dompurify-and-csp-headers', title: 'Hardening Web Apps with DOMPurify & Content Security Policy', category: 'Frontend Defense', readTime: '8 min read', author: 'SOC Engineering Team', date: 'July 28, 2026', excerpt: 'Learn how to prevent Reflected and DOM XSS through client-side HTML sanitization and strict script headers.', content: '' },
  { id: '3', slug: 'argon2id-vs-bcrypt-hashing', title: 'Argon2id vs bcrypt: Choosing Password Hash Derivation Functions', category: 'Cryptography', readTime: '10 min read', author: 'Crypto Research', date: 'July 15, 2026', excerpt: 'Comparing memory-hard Argon2id parameters against traditional bcrypt work factors for credential storage.', content: '' },
];

export const BlogPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)]">
        <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-2 font-mono font-bold text-sm">
          <BookOpen className="w-5 h-5" />
          <span>CYBER_INSIGHTS // TECHNICAL_BLOG</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white mb-2">
          Cybersecurity Educational Articles
        </h1>
        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          Evergreen defensive security research, code hardening tutorials, and vulnerability analysis.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {DEMO_ARTICLES.map(art => (
          <CyberCard key={art.id} title={art.title} badge={art.category} icon={<BookOpen className="w-5 h-5" />}>
            <div className="space-y-4 font-mono text-xs">
              <p className="text-slate-300 font-sans text-xs line-clamp-3 leading-relaxed">{art.excerpt}</p>
              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-800">
                <span>{art.author}</span>
                <span>{art.readTime}</span>
              </div>
            </div>
          </CyberCard>
        ))}
      </div>
    </div>
  );
};
