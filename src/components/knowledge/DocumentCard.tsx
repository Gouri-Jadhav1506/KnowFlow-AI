// src/components/knowledge/DocumentCard.tsx
'use client';

import React from 'react';
import { FileText, Calendar, Trash2, Shield, AlertTriangle } from 'lucide-react';
import { KnowledgeDocument } from '@/types';
import { Badge } from '../ui/Badge';
import { formatBytes } from '@/lib/utils';

export interface DocumentCardProps {
  document: KnowledgeDocument;
  onOpenDetails: (doc: KnowledgeDocument) => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
}

export const DocumentCard: React.FC<DocumentCardProps> = ({
  document,
  onOpenDetails,
  onDelete
}) => {
  const { title, fileType, fileSize, status, tags, uploadedAt, category } = document;

  const getStatusBadge = () => {
    switch (status) {
      case 'indexed':
        return <Badge variant="success" dot>Indexed</Badge>;
      case 'processing':
        return <Badge variant="warning" dot className="animate-pulse">Processing</Badge>;
      case 'failed':
        return <Badge variant="error" dot>Failed</Badge>;
      case 'pending':
      default:
        return <Badge variant="secondary" dot>Pending</Badge>;
    }
  };

  const getFileIconColor = () => {
    switch (fileType) {
      case 'pdf': return 'file-icon-pdf';
      case 'docx': return 'file-icon-word';
      case 'md':
      case 'txt': return 'file-icon-text';
      case 'csv': return 'file-icon-csv';
      default: return 'file-icon-generic';
    }
  };

  return (
    <div className="card card-interactive doc-card-item" onClick={() => onOpenDetails(document)}>
      {/* Top action header */}
      <div className="doc-card-header">
        <div className={`file-icon-wrapper ${getFileIconColor()}`}>
          <FileText size={18} />
        </div>
        <div className="doc-header-badges">
          {getStatusBadge()}
          <button 
            className="doc-delete-btn" 
            onClick={(e) => onDelete(document.id, e)}
            title="Remove document index"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="doc-card-body">
        <h4 className="doc-card-title" title={title}>{title}</h4>
        <p className="doc-card-category">{category}</p>
        
        {/* Excerpt */}
        <p className="doc-card-excerpt">
          {document.description.substring(0, 100)}...
        </p>
      </div>

      {/* Tags & Meta */}
      <div className="doc-card-footer">
        <div className="doc-tags-row">
          {tags.map((tag) => (
            <span 
              key={tag.id} 
              className="doc-tag-pill" 
              style={{ backgroundColor: `${tag.color}15`, color: tag.color, borderColor: `${tag.color}35` }}
            >
              {tag.name}
            </span>
          ))}
        </div>

        <div className="doc-meta-row">
          <div className="doc-meta-item">
            <Calendar size={12} />
            <span>{new Date(uploadedAt).toLocaleDateString()}</span>
          </div>
          <span className="meta-dot-divider" />
          <span className="doc-size-text">{formatBytes(fileSize)}</span>
        </div>
      </div>

      <style jsx global>{`
        .doc-card-item {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 240px;
          position: relative;
        }

        .doc-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.25rem;
        }

        .file-icon-wrapper {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* File extension styling colors */
        .file-icon-pdf { background-color: rgba(239, 68, 68, 0.12); color: #ef4444; }
        .file-icon-word { background-color: rgba(59, 130, 246, 0.12); color: #3b82f6; }
        .file-icon-text { background-color: rgba(95, 98, 241, 0.12); color: var(--accent-primary); }
        .file-icon-csv { background-color: rgba(16, 185, 129, 0.12); color: #10b981; }
        .file-icon-generic { background-color: rgba(148, 163, 184, 0.12); color: #94a3b8; }

        .doc-header-badges {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .doc-delete-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 6px;
          border-radius: var(--radius-sm);
          transition: all var(--transition-fast);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .doc-delete-btn:hover {
          background-color: rgba(239, 68, 68, 0.1);
          color: #ef4444;
        }

        .doc-card-body {
          flex: 1;
          margin-bottom: 1.25rem;
        }

        .doc-card-title {
          font-size: 0.95rem;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 2px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .doc-card-category {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--accent-ai);
          letter-spacing: 0.02em;
          margin-bottom: 8px;
        }

        .doc-card-excerpt {
          font-size: 0.82rem;
          color: var(--text-secondary);
          line-height: 1.45;
        }

        .doc-card-footer {
          border-top: 1px solid var(--border-muted);
          padding-top: 0.88rem;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .doc-tags-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .doc-tag-pill {
          font-size: 0.7rem;
          font-weight: 600;
          padding: 1px 8px;
          border-radius: 4px;
          border: 1px solid transparent;
        }

        .doc-meta-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .doc-meta-item {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .meta-dot-divider {
          width: 3px;
          height: 3px;
          background-color: var(--text-muted);
          border-radius: 50%;
        }

        .doc-size-text {
          font-weight: 500;
        }
      `}</style>
    </div>
  );
};
