// src/components/chat/SourceCitation.tsx
'use client';

import React from 'react';
import { FileText, ArrowUpRight } from 'lucide-react';
import { DocumentSource } from '@/types';
import { classNames } from '@/lib/utils';

export interface SourceCitationProps {
  source: DocumentSource;
  onClick: () => void;
}

export const SourceCitation: React.FC<SourceCitationProps> = ({
  source,
  onClick
}) => {
  const { documentTitle, fileType, relevanceScore } = source;

  const getFileStyle = () => {
    switch (fileType) {
      case 'pdf': return 'cite-pdf';
      case 'docx': return 'cite-word';
      case 'md':
      case 'txt': return 'cite-text';
      case 'csv': return 'cite-csv';
      default: return 'cite-generic';
    }
  };

  return (
    <button 
      onClick={onClick}
      className={classNames('citation-chip-box', getFileStyle())}
      title={`Relevance score: ${relevanceScore}%`}
    >
      <FileText size={12} className="cite-file-icon" />
      <span className="cite-doc-title">{documentTitle}</span>
      <span className="cite-score">{relevanceScore}%</span>
      <ArrowUpRight size={10} className="cite-arrow-icon" />

      <style jsx global>{`
        .citation-chip-box {
          background-color: var(--bg-elevated);
          border: 1px solid var(--border-muted);
          border-radius: var(--radius-sm);
          padding: 0.25rem 0.6rem;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition: all var(--transition-fast);
          max-width: 220px;
          text-align: left;
        }

        .citation-chip-box:hover {
          border-color: var(--border-active);
          transform: translateY(-1px);
        }

        .cite-file-icon {
          flex-shrink: 0;
        }

        .cite-doc-title {
          font-size: 0.78rem;
          font-weight: 500;
          color: var(--text-primary);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          flex: 1;
        }

        .cite-score {
          font-size: 0.7rem;
          font-weight: 600;
          font-family: var(--font-mono);
          padding: 0px 4px;
          border-radius: 3px;
        }

        .cite-arrow-icon {
          color: var(--text-muted);
          opacity: 0.7;
        }

        /* File extension theme stubs */
        .cite-pdf .cite-file-icon { color: #ef4444; }
        .cite-pdf .cite-score { background-color: rgba(239, 68, 68, 0.12); color: #ef4444; }

        .cite-word .cite-file-icon { color: #3b82f6; }
        .cite-word .cite-score { background-color: rgba(59, 130, 246, 0.12); color: #3b82f6; }

        .cite-text .cite-file-icon { color: var(--accent-primary); }
        .cite-text .cite-score { background-color: var(--accent-primary-glow); color: var(--accent-primary); }

        .cite-csv .cite-file-icon { color: #10b981; }
        .cite-csv .cite-score { background-color: rgba(16, 185, 129, 0.12); color: #10b981; }
      `}</style>
    </button>
  );
};
