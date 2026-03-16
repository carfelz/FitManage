import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'danger' | 'warning' | 'muted';
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'muted' }) => {
  const variants = {
    success: 'bg-green-500/20 text-green-400 border-green-500/20',
    danger: 'bg-red-500/20 text-red-400 border-red-500/20',
    warning: 'bg-amber-500/20 text-amber-400 border-amber-500/20',
    muted: 'bg-slate-700/50 text-text-muted border-white/5'
  };

  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${variants[variant]}`}>
      {children}
    </span>
  );
};
