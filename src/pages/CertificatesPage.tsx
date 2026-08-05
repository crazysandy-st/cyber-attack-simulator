import React, { useRef } from 'react';
import { Award, Download, ShieldCheck, Printer } from 'lucide-react';
import { CyberCard } from '../components/common/CyberCard';
import { CyberButton } from '../components/common/CyberButton';
import { useAuth } from '../context/AuthContext';

export const CertificatesPage: React.FC = () => {
  const { user } = useAuth();
  const certRef = useRef<HTMLDivElement>(null);

  const certData = user?.certificates[0] || {
    id: 'cert_990011',
    courseTitle: 'Web Application Defensive Security & Hardening',
    issueDate: new Date().toISOString().split('T')[0],
    verificationId: 'CAS-CERT-998811-SEC',
    userName: user?.displayName || 'Alex Mercer'
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8 font-sans">
      <div className="glass-panel-glow rounded-xl p-6 border border-[var(--cyber-primary)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3 text-[var(--cyber-primary)] mb-1 font-mono font-bold text-sm">
            <Award className="w-5 h-5" />
            <span>CERTIFICATION_ENGINE // VERIFIED_CREDENTIALS</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white">
            Official Completion Certificate
          </h1>
        </div>

        <div className="flex items-center space-x-3">
          <CyberButton onClick={handlePrint} icon={<Printer className="w-4 h-4" />}>
            PRINT / DOWNLOAD PDF
          </CyberButton>
        </div>
      </div>

      {/* Certificate High-Res Visual Frame */}
      <div ref={certRef} className="print:m-0 print:p-0">
        <div className="relative p-8 sm:p-12 rounded-2xl bg-[#050A12] border-2 border-[var(--cyber-primary)] shadow-[0_0_30px_var(--cyber-dim)] space-y-8 font-mono text-center overflow-hidden">
          {/* Cyber Decorative Corner Brackets */}
          <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-[var(--cyber-primary)]"></div>
          <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-[var(--cyber-primary)]"></div>
          <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-[var(--cyber-primary)]"></div>
          <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-[var(--cyber-primary)]"></div>

          <div className="flex items-center justify-center space-x-3 text-[var(--cyber-primary)]">
            <ShieldCheck className="w-10 h-10" />
            <span className="text-xl sm:text-2xl font-extrabold tracking-widest text-white">CYBER ATTACK SIMULATOR</span>
          </div>

          <div className="space-y-2">
            <div className="text-xs sm:text-sm text-slate-400 tracking-widest uppercase">Official Educational Certificate of Completion</div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--cyber-primary)] text-cyber-glow pt-2">
              {certData.userName}
            </h2>
          </div>

          <div className="max-w-2xl mx-auto text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
            Has successfully completed all sandboxed laboratory simulations, theory coursework, and assessment quizzes for:
            <div className="font-mono font-bold text-white text-base sm:text-lg mt-2 text-[var(--cyber-primary)]">
              "{certData.courseTitle}"
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-xl mx-auto pt-6 border-t border-slate-800 text-xs text-slate-400">
            <div>
              <span className="block text-[10px] text-slate-500">DATE ISSUED:</span>
              <span className="text-white font-bold">{certData.issueDate}</span>
            </div>
            <div>
              <span className="block text-[10px] text-slate-500">VERIFICATION HASH:</span>
              <span className="text-[var(--cyber-primary)] font-bold">{certData.verificationId}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
