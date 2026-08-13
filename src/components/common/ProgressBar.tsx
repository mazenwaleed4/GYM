import React from 'react';

interface ProgressBarProps {
  progress: number; // 0 to 100
  color?: 'emerald' | 'cyan' | 'purple' | 'amber' | 'white';
  height?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  label?: string;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  color = 'emerald',
  height = 'md',
  showLabel = false,
  label,
  className = ''
}) => {
  const clamped = Math.min(100, Math.max(0, progress));

  const colors = {
    emerald: 'bg-gradient-to-r from-emerald-500 to-teal-400',
    cyan: 'bg-gradient-to-r from-cyan-500 to-blue-500',
    purple: 'bg-gradient-to-r from-purple-500 to-indigo-500',
    amber: 'bg-gradient-to-r from-amber-500 to-orange-500',
    white: 'bg-white'
  };

  const heights = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4'
  };

  return (
    <div className={`w-full ${className}`}>
      {(showLabel || label) && (
        <div className="flex justify-between items-center text-xs text-zinc-400 mb-1.5 font-medium">
          <span>{label || 'Progress'}</span>
          <span>{Math.round(clamped)}%</span>
        </div>
      )}
      <div className={`w-full bg-zinc-800/80 rounded-full overflow-hidden ${heights[height]}`}>
        <div
          className={`${colors[color]} h-full rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
};
