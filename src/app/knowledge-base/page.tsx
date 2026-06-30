// src/app/knowledge-base/page.tsx
'use client';

import React, { useState } from 'react';
import { Search, FolderLock, Filter, Plus, Calendar, HardDrive, ShieldAlert, Sparkles, FileText } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { KnowledgeDocument } from '@/types';
import { UploadZone } from '@/components/knowledge/UploadZone';
import { DocumentCard } from '@/components/knowledge/DocumentCard';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { formatBytes } from '@/lib/utils';

export default function KnowledgeBasePage() {
  const { documents, addDocument } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [activeDetailDoc, setActiveDetailDoc] = useState<KnowledgeDocument | null>(null);

  // Deletion stub
  const handleDeleteDoc = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this document from the vector index?')) {
      // In a real app we'd dispatch deletion. For mock, let's just trigger window alerts.
      alert('Document index deletion simulated successfully.');
    }
  };

  // Derive categories list dynamically
  const categories = ['All', ...Array.from(new Set(documents.map((d) => d.category)))];

  // Filter documents
  const filteredDocs = documents.filter((doc) => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="knowledge-page-container">
      {/* Page Header Area */}
      <div className="kb-header-row">
        <div>
          <h1 className="kb-page-title">Workspace Index</h1>
          <p className="kb-page-desc">Ingest, search, and manage your vector database libraries</p>
        </div>
        <Button 
          variant="primary" 
          icon={<Plus size={18} />} 
          onClick={() => setIsUploadModalOpen(true)}
        >
          Add Documents
        </Button>
      </div>

      {/* Main Filter Row */}
      <div className="kb-controls-bar">
        {/* Search */}
        <div className="kb-search-container">
          <Search size={16} className="kb-search-icon" />
          <input 
            type="text" 
            placeholder="Search documents by name or content..." 
            className="input-field kb-search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Category filters stubs */}
        <div className="kb-category-scroll">
          <div className="filter-label-icon">
            <Filter size={14} />
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`category-pill ${selectedCategory === cat ? 'category-pill-active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Upload Zone (Inline collapsing or button triggered) */}
      <UploadZone />

      {/* Document Grid Display */}
      {filteredDocs.length === 0 ? (
        <div className="card kb-empty-state">
          <FolderLock size={48} className="empty-state-icon" />
          <h3 className="empty-state-title">No documents found</h3>
          <p className="empty-state-subtitle">
            Try adjusting your search queries or upload fresh PDF, TXT, or CSV files to index.
          </p>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
          >
            Clear Filters
          </Button>
        </div>
      ) : (
        <div className="grid-3 kb-grid-layout">
          {filteredDocs.map((doc) => (
            <DocumentCard 
              key={doc.id}
              document={doc}
              onOpenDetails={(d) => setActiveDetailDoc(d)}
              onDelete={handleDeleteDoc}
            />
          ))}
        </div>
      )}

      {/* Modal: Document upload portal */}
      <Modal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        title="Upload Corporate Document"
        size="md"
      >
        <div className="modal-upload-inner">
          <p className="modal-upload-guide">
            Add documents to your private, SOC2-protected vector cache. Your files are chunked, embedded using OpenAI text-embedding-3-small, and made available for RAG conversations immediately.
          </p>
          <UploadZone />
          <div className="modal-upload-actions">
            <Button variant="secondary" onClick={() => setIsUploadModalOpen(false)}>Done</Button>
          </div>
        </div>
      </Modal>

      {/* Modal: Document inspection drawer */}
      <Modal
        isOpen={!!activeDetailDoc}
        onClose={() => setActiveDetailDoc(null)}
        title={activeDetailDoc?.title || 'Document Metadata'}
        size="lg"
      >
        {activeDetailDoc && (
          <div className="doc-details-view">
            <div className="details-header-card">
              <div className="details-type-badge">
                <FileText size={20} className="type-badge-icon" />
                <span className="type-badge-text">{activeDetailDoc.fileType.toUpperCase()} file</span>
              </div>
              <div className="details-meta-block">
                <span className="detail-meta-lbl">Size</span>
                <span className="detail-meta-val">{formatBytes(activeDetailDoc.fileSize)}</span>
              </div>
              <div className="details-meta-block">
                <span className="detail-meta-lbl">Indexed On</span>
                <span className="detail-meta-val">
                  {activeDetailDoc.indexedAt ? new Date(activeDetailDoc.indexedAt).toLocaleDateString() : 'Pending'}
                </span>
              </div>
              <div className="details-meta-block">
                <span className="detail-meta-lbl">Category</span>
                <span className="detail-meta-val">{activeDetailDoc.category}</span>
              </div>
            </div>

            <div className="details-content-box">
              <h4 className="details-subheading">Auto-generated Summary</h4>
              <p className="details-description">{activeDetailDoc.description}</p>

              <h4 className="details-subheading">Vector Index Snippet</h4>
              <div className="details-excerpt-block">
                <code>{activeDetailDoc.excerpt}</code>
              </div>
            </div>

            <div className="details-security-bar">
              <ShieldAlert size={16} className="security-shield-icon" />
              <span>Workspace security parameters restrict access to: <b>{activeDetailDoc.tags.map(t => t.name).join(', ') || 'All Roles'}</b></span>
            </div>
          </div>
        )}
      </Modal>

      <style jsx global>{`
        .knowledge-page-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .kb-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .kb-page-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #ffffff;
        }

        .kb-page-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        /* Controls filter bar */
        .kb-controls-bar {
          display: flex;
          gap: 1rem;
          align-items: center;
          background-color: var(--bg-surface);
          border: 1px solid var(--border-muted);
          padding: 0.75rem 1.25rem;
          border-radius: var(--radius-md);
        }

        .kb-search-container {
          position: relative;
          flex: 1;
        }

        .kb-search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-secondary);
        }

        .kb-search-input {
          padding-left: 2.25rem !important;
        }

        .kb-category-scroll {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .filter-label-icon {
          color: var(--text-muted);
          display: flex;
          align-items: center;
          margin-right: 4px;
        }

        .category-pill {
          background-color: var(--bg-elevated);
          border: 1px solid var(--border-muted);
          color: var(--text-secondary);
          padding: 0.35rem 0.85rem;
          border-radius: 9999px;
          font-size: 0.82rem;
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .category-pill:hover {
          border-color: var(--border-active);
          color: var(--text-primary);
        }

        .category-pill-active {
          background-color: var(--accent-primary-glow);
          border-color: var(--accent-primary);
          color: #ffffff;
          font-weight: 600;
        }

        /* Empty state */
        .kb-empty-state {
          padding: 4rem 2rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .empty-state-icon {
          color: var(--text-muted);
          margin-bottom: 0.5rem;
        }

        .empty-state-title {
          font-size: 1.15rem;
          font-weight: 600;
          color: #ffffff;
        }

        .empty-state-subtitle {
          font-size: 0.88rem;
          color: var(--text-secondary);
          max-width: 440px;
          margin-bottom: 0.5rem;
        }

        /* Detail Modal views */
        .doc-details-view {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .details-header-card {
          background-color: var(--bg-elevated);
          border: 1px solid var(--border-muted);
          border-radius: var(--radius-md);
          padding: 1.25rem;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        .details-type-badge {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 4px;
        }

        .type-badge-icon {
          color: var(--accent-ai);
        }

        .type-badge-text {
          font-size: 0.82rem;
          font-weight: 700;
          color: #ffffff;
        }

        .details-meta-block {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .detail-meta-lbl {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 600;
        }

        .detail-meta-val {
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .details-subheading {
          font-size: 0.95rem;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 0.5rem;
          margin-top: 1rem;
        }

        .details-description {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .details-excerpt-block {
          background-color: var(--bg-base);
          border: 1px solid var(--border-muted);
          border-radius: var(--radius-sm);
          padding: 1rem;
          font-family: var(--font-mono);
          font-size: 0.82rem;
          line-height: 1.5;
          color: var(--text-secondary);
          white-space: pre-wrap;
        }

        .details-security-bar {
          display: flex;
          align-items: center;
          gap: 8px;
          background-color: rgba(245, 158, 11, 0.08);
          border: 1px solid rgba(245, 158, 11, 0.2);
          color: var(--accent-warning);
          font-size: 0.8rem;
          padding: 0.75rem 1rem;
          border-radius: var(--radius-sm);
        }

        .security-shield-icon {
          color: var(--accent-warning);
        }

        .modal-upload-inner {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .modal-upload-guide {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .modal-upload-actions {
          display: flex;
          justify-content: flex-end;
          border-top: 1px solid var(--border-muted);
          padding-top: 1rem;
        }

        @media (max-width: 768px) {
          .kb-controls-bar {
            flex-direction: column;
            align-items: flex-start;
          }
          .details-header-card {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }
        }
      `}</style>
    </div>
  );
}
