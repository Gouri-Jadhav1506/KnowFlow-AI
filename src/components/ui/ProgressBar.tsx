// src/components/ui/ProgressBar.tsx
import React from 'react';
import { classNames } from '@/lib/utils';

export interface ProgressBarProps {
  value: number; // 0 to 100
  variant?: 'primary' | 'success' | 'warning' | 'ai';
  showLabel?: boolean;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  variant = 'primary',
  showLabel = false,
  className
}) => {
  const percentage = Math.min(Math.max(value, 0), 100);

  return (
    <div className={classNames('progress-container', className)}>
      {showLabel && (
        <div className="progress-label-row">
          <span className="progress-label-text">Indexing Knowledge</span>
          <span className="progress-label-percent">{Math.round(percentage)}%</span>
        </div>
      )}
      <div className="progress-track">
        <div 
          className={classNames('progress-fill', `progress-fill-${variant}`)} 
          style={{ width: `${percentage}%` }}
        />
      </div>

      <style jsx global>{`
        .progress-container {
          width: 100%;
        }

        .progress-label-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--text-secondary);
          margin-bottom: 6px;
        }

        .progress-track {
          width: 100%;
          height: 6px;
          background-color: var(--bg-elevated);
          border-radius: 9999px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          border-radius: 9999px;
          transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .progress-fill-primary {
          background-color: var(--accent-primary);
        }

        .progress-fill-success {
          background-color: var(--accent-success);
        }

        .progress-fill-warning {
          background-color: var(--accent-warning);
        }

        .progress-fill-ai {
          background: linear-gradient(90deg, var(--accent-primary) 0%, var(--accent-ai) 100%);
        }
      `}</style>
    </div>
  );
};
