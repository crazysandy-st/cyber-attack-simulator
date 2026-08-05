import React from 'react';
import { BookOpen, CheckCircle2, ArrowRight } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { COURSES_CATALOG } from './LearnPage';

export const CourseDetailPage: React.FC<{ slug?: string; onNavigate: (path: string) => void }> = ({ slug = 'web-security-fundamentals', onNavigate }) => {
  const course = COURSES_CATALOG.find(c => c.slug === slug) || COURSES_CATALOG[0];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)]">
        <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-2 font-mono font-bold text-sm">
          <BookOpen className="w-5 h-5" />
          <span>COURSE_MODULE // {course.category.toUpperCase()}</span>
        </div>
        <h1 className="text-3xl font-mono font-extrabold text-white mb-2">{course.title}</h1>
        <p className="text-slate-300 text-sm">{course.description}</p>
      </div>

      {/* Theory & Modules */}
      <CyberCard title="Module 1: Introduction to Web Vulnerabilities" icon={<BookOpen className="w-5 h-5" />}>
        <div className="space-y-4 text-sm font-sans leading-relaxed text-slate-200">
          <p>
            Modern web applications rely on trust boundaries between user input, client browsers, application servers, and databases. When untrusted input crosses boundaries without sanitization or parameterization, vulnerabilities arise.
          </p>

          <div className="p-4 rounded-xl bg-[#020409] border border-slate-800 font-mono text-xs text-[var(--cyber-primary)]">
            🔑 GOLDEN RULE OF DEFENSIVE SECURITY: Never trust raw client input. Always validate, sanitize, and encode.
          </div>

          <div className="pt-4 flex items-center space-x-4">
            <CyberButton onClick={() => onNavigate('/labs/sql-injection')}>
              LAUNCH HANDS-ON LAB SIMULATION
            </CyberButton>
            <CyberButton variant="success" onClick={() => onNavigate('/quiz')}>
              TAKE ASSESSMENT QUIZ
            </CyberButton>
          </div>
        </div>
      </CyberCard>
    </div>
  );
};
