import React from 'react';

interface CyberCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  hoverEffect?: boolean;
  badge?: string;
  title?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
}

export const CyberCard: React.FC<CyberCardProps> = ({
  children,
  className = '',
  glow = false,
  hoverEffect = true,
  badge,
  title,
  icon,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`relative rounded-xl p-6 transition-all duration-300 ${
        glow ? 'glass-panel-glow' : 'glass-panel'
      } ${
        hoverEffect
          ? 'hover:-translate-y-1 hover:border-[var(--cyber-primary)] hover:shadow-[0_0_20px_var(--cyber-dim)] cursor-pointer'
          : ''
      } ${className}`}
    >
      {/* Scanning Header Accent */}
      <div className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-[var(--cyber-primary)] to-transparent opacity-40"></div>

      {(title || badge || icon) && (
        <div className="flex items-center justify-between mb-4 border-b border-slate-800/80 pb-3">
          <div className="flex items-center space-x-3">
            {icon && <div className="text-[var(--cyber-primary)]">{icon}</div>}
            {title && <h3 className="text-lg font-mono font-bold tracking-wide text-white">{title}</h3>}
          </div>
          {badge && (
            <span className="px-2.5 py-0.5 text-xs font-mono font-semibold rounded bg-[var(--cyber-dim)] text-[var(--cyber-primary)] border border-[var(--cyber-primary)]/40">
              {badge}
            </span>
          )}
        </div>
      )}

      {children}
    </div>
  );
};
