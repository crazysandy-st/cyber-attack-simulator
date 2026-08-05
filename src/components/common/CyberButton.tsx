import React from 'react';
import { useSound } from '../../context/SoundContext';

interface CyberButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const CyberButton: React.FC<CyberButtonProps> = ({
  variant = 'primary',
  size = 'md',
  icon,
  children,
  onClick,
  className = '',
  ...props
}) => {
  const { playClick } = useSound();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    playClick();
    if (onClick) onClick(e);
  };

  const baseStyles = 'relative inline-flex items-center justify-center font-mono font-semibold tracking-wide transition-all duration-300 rounded focus:outline-none overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed';

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-base',
  };

  const variantStyles = {
    primary: 'bg-[var(--cyber-primary)] text-black hover:bg-[#00FFFF] shadow-[0_0_15px_var(--cyber-glow)] hover:shadow-[0_0_25px_var(--cyber-primary)]',
    secondary: 'bg-cyber-card border border-[var(--cyber-primary)] text-[var(--cyber-primary)] hover:bg-[var(--cyber-dim)] shadow-[0_0_10px_var(--cyber-dim)]',
    danger: 'bg-red-600 text-white hover:bg-red-500 shadow-[0_0_15px_rgba(255,51,68,0.5)]',
    success: 'bg-[#00FF66] text-black hover:bg-[#66FF99] shadow-[0_0_15px_rgba(0,255,102,0.4)]',
    outline: 'bg-transparent border border-slate-700 text-slate-300 hover:border-[var(--cyber-primary)] hover:text-[var(--cyber-primary)]',
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      onClick={handleClick}
      {...props}
    >
      {/* Corner Cyber Accents */}
      <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-current opacity-70 group-hover:scale-110 transition-transform"></span>
      <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-current opacity-70 group-hover:scale-110 transition-transform"></span>

      {icon && <span className="mr-2 inline-flex items-center">{icon}</span>}
      <span className="relative z-10">{children}</span>
    </button>
  );
};
