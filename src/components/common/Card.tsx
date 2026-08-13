import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
  glow?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  hoverEffect = false,
  glow = false
}) => {
  const hoverStyles = hoverEffect
    ? 'hover:border-zinc-700 hover:bg-zinc-800/80 transition-all duration-200 cursor-pointer hover:shadow-xl hover:-translate-y-0.5'
    : '';

  const glowStyles = glow ? 'shadow-lg shadow-emerald-500/5 border-emerald-500/20' : '';

  return (
    <div
      onClick={onClick}
      className={`bg-[#151515] border border-zinc-800/80 rounded-2xl p-5 text-white shadow-md ${hoverStyles} ${glowStyles} ${className}`}
    >
      {children}
    </div>
  );
};
