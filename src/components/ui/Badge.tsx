// src/components/ui/Badge.tsx
import React from 'react';
import { classNames } from '@/lib/utils';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'ai' | 'purple' | 'outline';
  dot?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'secondary',
  dot = false,
  className
}) => {
  return (
    <span className={classNames('badge-base', `badge-${variant}`, className)}>
      {dot && <span className="badge-dot" />}
      {children}

      <style jsx global>{`
        .badge-base {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.15rem 0.5rem;
          border-radius: 9999px;
          line-height: 1.2;
          width: max-content;
        }

        .badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: currentColor;
        }

        /* Color classes */
        .badge-primary {
          background-color: var(--accent-primary-glow);
          color: var(--accent-primary);
        }

        .badge-secondary {
          background-color: var(--bg-elevated);
          color: var(--text-secondary);
          border: 1px solid var(--border-muted);
        }

        .badge-success {
          background-color: rgba(16, 185, 129, 0.12);
          color: var(--accent-success);
        }

        .badge-warning {
          background-color: rgba(245, 158, 11, 0.12);
          color: var(--accent-warning);
        }

        .badge-error {
          background-color: rgba(239, 68, 68, 0.12);
          color: var(--accent-error);
        }

        .badge-ai {
          background-color: var(--accent-ai-glow);
          color: var(--accent-ai);
          border: 1px solid rgba(0, 242, 254, 0.25);
        }

        .badge-purple {
          background-color: rgba(168, 85, 247, 0.12);
          color: var(--accent-purple);
        }

        .badge-outline {
          background-color: transparent;
          color: var(--text-secondary);
          border: 1px solid var(--border-muted);
        }
      `}</style>
    </span>
  );
};
