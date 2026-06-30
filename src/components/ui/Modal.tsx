// src/components/ui/Modal.tsx
import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { classNames } from '@/lib/utils';
import { Button } from './Button';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'md'
}) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay animate-fade-in" onClick={onClose}>
      <div 
        className={classNames('modal-content animate-slide-up', `modal-${size}`)} 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>
          <Button variant="ghost" size="sm" onClick={onClose} className="modal-close-btn">
            <X size={18} />
          </Button>
        </div>

        {/* Body */}
        <div className="modal-body">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="modal-footer">
            {footer}
          </div>
        )}
      </div>

      <style jsx global>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background-color: rgba(6, 7, 10, 0.75);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }

        .modal-content {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-muted);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg), 0 0 40px rgba(0, 0, 0, 0.6);
          display: flex;
          flex-direction: column;
          max-height: calc(100vh - 2rem);
          width: 100%;
          position: relative;
          overflow: hidden;
        }

        /* Sizes */
        .modal-sm { max-width: 440px; }
        .modal-md { max-width: 600px; }
        .modal-lg { max-width: 800px; }
        .modal-xl { max-width: 1140px; }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 1.5rem;
          border-bottom: 1px solid var(--border-muted);
        }

        .modal-title {
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .modal-close-btn {
          padding: 4px !important;
          border-radius: var(--radius-sm);
        }

        .modal-body {
          padding: 1.5rem;
          overflow-y: auto;
          flex: 1;
        }

        .modal-footer {
          padding: 1rem 1.5rem;
          background-color: var(--bg-elevated);
          border-top: 1px solid var(--border-muted);
          display: flex;
          justify-content: flex-end;
          align-items: center;
          gap: 0.75rem;
        }
      `}</style>
    </div>
  );
};
