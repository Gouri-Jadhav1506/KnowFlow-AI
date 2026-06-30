// src/components/ui/Button.tsx
import React from 'react';
import { classNames } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'premium' | 'ai';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'secondary',
  size = 'md',
  icon,
  iconPosition = 'left',
  loading,
  disabled,
  ...props
}) => {
  return (
    <button
      disabled={disabled || loading}
      className={classNames(
        'btn-base',
        `btn-${variant}`,
        `btn-${size}`,
        loading && 'btn-loading',
        className
      )}
      {...props}
    >
      {loading && (
        <span className="btn-spinner-container">
          <svg className="btn-spinner" viewBox="0 0 24 24" fill="none">
            <circle className="btn-spinner-track" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="btn-spinner-head" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        </span>
      )}
      {!loading && icon && iconPosition === 'left' && <span className="btn-icon-left">{icon}</span>}
      <span className="btn-content">{children}</span>
      {!loading && icon && iconPosition === 'right' && <span className="btn-icon-right">{icon}</span>}

      <style jsx global>{`
        .btn-base {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-sans);
          font-weight: 500;
          border-radius: var(--radius-md);
          border: 1px solid transparent;
          cursor: pointer;
          transition: all var(--transition-fast);
          outline: none;
          text-decoration: none;
          white-space: nowrap;
          user-select: none;
        }

        .btn-base:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none !important;
          box-shadow: none !important;
        }

        /* Sizes */
        .btn-sm {
          padding: 0.4rem 0.8rem;
          font-size: 0.85rem;
          gap: 6px;
        }
        .btn-md {
          padding: 0.6rem 1.2rem;
          font-size: 0.95rem;
          gap: 8px;
        }
        .btn-lg {
          padding: 0.8rem 1.6rem;
          font-size: 1.05rem;
          gap: 10px;
        }

        /* Variants */
        .btn-primary {
          background-color: var(--accent-primary);
          color: #ffffff;
          box-shadow: 0 4px 12px rgba(95, 98, 241, 0.2);
        }
        .btn-primary:hover:not(:disabled) {
          background-color: var(--accent-primary-hover);
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(95, 98, 241, 0.35);
        }
        .btn-primary:active:not(:disabled) {
          transform: translateY(0);
        }

        .btn-secondary {
          background-color: var(--bg-elevated);
          border-color: var(--border-muted);
          color: var(--text-primary);
        }
        .btn-secondary:hover:not(:disabled) {
          background-color: var(--bg-popover);
          border-color: var(--border-active);
          color: #ffffff;
        }

        .btn-outline {
          background-color: transparent;
          border-color: var(--border-muted);
          color: var(--text-secondary);
        }
        .btn-outline:hover:not(:disabled) {
          border-color: var(--border-focus);
          color: var(--text-primary);
        }

        .btn-ghost {
          background-color: transparent;
          color: var(--text-secondary);
        }
        .btn-ghost:hover:not(:disabled) {
          background-color: var(--bg-elevated);
          color: var(--text-primary);
        }

        .btn-premium {
          background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-purple) 100%);
          color: #ffffff;
          box-shadow: 0 4px 15px rgba(168, 85, 247, 0.25);
        }
        .btn-premium:hover:not(:disabled) {
          filter: brightness(1.1);
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(168, 85, 247, 0.4);
        }

        .btn-ai {
          background-color: #06070a;
          color: var(--text-primary);
          border-color: var(--border-active);
          position: relative;
          box-shadow: 0 0 15px rgba(0, 242, 254, 0.1);
        }
        .btn-ai::after {
          content: '';
          position: absolute;
          inset: -1px;
          border-radius: var(--radius-md);
          padding: 1px;
          background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-ai) 100%);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
          opacity: 0.6;
          transition: opacity var(--transition-fast);
        }
        .btn-ai:hover:not(:disabled) {
          background-color: var(--bg-surface);
          box-shadow: 0 0 20px var(--accent-ai-glow);
        }
        .btn-ai:hover:not(:disabled)::after {
          opacity: 1;
        }

        /* Spinner & Icons */
        .btn-spinner-container {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 1rem;
          height: 1rem;
        }
        .btn-spinner {
          animation: btn-rotate 1s linear infinite;
          width: 100%;
          height: 100%;
        }
        .btn-spinner-track {
          opacity: 0.25;
        }
        .btn-spinner-head {
          opacity: 0.75;
        }
        .btn-icon-left, .btn-icon-right {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .btn-loading {
          cursor: wait;
        }

        @keyframes btn-rotate {
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </button>
  );
};
