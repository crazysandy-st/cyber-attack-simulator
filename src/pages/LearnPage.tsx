import React from 'react';
import { BookOpen, Shield, Code, Database, Key, Radio, Cpu, Award } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { Course } from '../types';

export const COURSES_CATALOG: Course[] = [
  { id: 'c1', slug: 'web-security-fundamentals', title: 'Web Security Fundamentals', category: 'Web Security', description: 'Comprehensive guide covering SQL Injection, XSS, CSRF, and Authentication hardening.', level: 'BEGINNER', durationMinutes: 60, modulesCount: 5, xpReward: 500, lessons: [] },
  { id: 'c2', slug: 'networking-and-protocols', title: 'Networking & Transport Security', category: 'Networking', description: 'Master TCP/IP packet structures, Wireshark packet inspection, and TLS encryption.', level: 'INTERMEDIATE', durationMinutes: 45, modulesCount: 4, xpReward: 400, lessons: [] },
  { id: 'c3', slug: 'cryptography-essentials', title: 'Applied Cryptography Essentials', category: 'Cryptography', description: 'Explore symmetric/asymmetric encryption algorithms, digital signatures, and hashing.', level: 'INTERMEDIATE', durationMinutes: 50, modulesCount: 4, xpReward: 450, lessons: [] },
  { id: 'c4', slug: 'soc-incident-response', title: 'SOC Incident Response & Defense', category: 'SOC Operations', description: 'Learn threat monitoring, live event correlation, and defensive mitigation strategies.', level: 'ADVANCED', durationMinutes: 75, modulesCount: 6, xpReward: 600, lessons: [] },
];

export const LearnPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)]">
        <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-2 font-mono font-bold text-sm">
          <BookOpen className="w-5 h-5" />
          <span>LEARNING_CENTER // ACADEMY</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white mb-2">
          Cybersecurity Educational Courses
        </h1>
        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          Structured theory, visual architecture diagrams, and interactive assessments designed to build professional security skills.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {COURSES_CATALOG.map(c => (
          <CyberCard key={c.id} title={c.title} badge={c.level} icon={<BookOpen className="w-5 h-5" />}>
            <div className="space-y-4 font-mono text-xs">
              <p className="text-slate-300 font-sans text-xs leading-relaxed">{c.description}</p>
              <div className="flex items-center justify-between text-slate-400 pt-2 border-t border-slate-800">
                <span>{c.modulesCount} Modules ({c.durationMinutes} mins)</span>
                <span className="text-[var(--cyber-primary)] font-bold">+{c.xpReward} XP</span>
              </div>
              <CyberButton size="sm" className="w-full" onClick={() => onNavigate(`/courses/${c.slug}`)}>
                START COURSE
              </CyberButton>
            </div>
          </CyberCard>
        ))}
      </div>
    </div>
  );
};
