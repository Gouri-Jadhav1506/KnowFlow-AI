// src/app/search/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Search, Sparkles, FileText, ArrowRight, FolderSearch, Calendar, HelpCircle } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { SearchResult, FileType } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';

export default function SearchPage() {
  const { documents, triggerSearchQuery, setTriggerSearchQuery } = useApp();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Sync with global shortcut queries
  useEffect(() => {
    if (triggerSearchQuery) {
      setQuery(triggerSearchQuery);
      performSearch(triggerSearchQuery);
      setTriggerSearchQuery(''); // clear hook
    }
  }, [triggerSearchQuery]);

  const performSearch = (searchVal: string) => {
    if (!searchVal.trim()) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    setLoading(true);
    setHasSearched(true);

    // Simulate vector-search delay stubs
    setTimeout(() => {
      const q = searchVal.toLowerCase();
      const matched = documents.filter((doc) => {
        return (
          doc.title.toLowerCase().includes(q) ||
          doc.description.toLowerCase().includes(q) ||
          doc.category.toLowerCase().includes(q) ||
          doc.excerpt.toLowerCase().includes(q)
        );
      });

      const parsedResults: SearchResult[] = matched.map((doc, idx) => {
        // Highlighting simulation
        const excerpt = doc.excerpt;
        const index = excerpt.toLowerCase().indexOf(q);
        let highlighted = excerpt;
        
        if (index !== -1) {
          const matchWord = excerpt.substring(index, index + q.length);
          highlighted = excerpt.replace(
            matchWord,
            `<mark class="highlight-search-term">${matchWord}</mark>`
          );
        } else {
          highlighted = `<mark class="highlight-search-term">${excerpt.substring(0, Math.min(excerpt.length, 30))}</mark>${excerpt.substring(Math.min(excerpt.length, 30))}`;
        }

        return {
          id: `res-${doc.id}-${idx}`,
          documentId: doc.id,
          documentTitle: doc.title,
          fileType: doc.fileType,
          excerpt: doc.excerpt,
          highlightedExcerpt: highlighted,
          relevanceScore: Math.round((0.88 + (0.12 / (idx + 1))) * 100),
          category: doc.category,
          uploadedAt: doc.uploadedAt,
          tags: doc.tags
        };
      });

      setResults(parsedResults);
      setLoading(false);
    }, 450);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(query);
  };

  const getFileStyle = (fileType: FileType) => {
    switch (fileType) {
      case 'pdf': return 'search-pdf';
      case 'docx': return 'search-word';
      case 'md':
      case 'txt': return 'search-text';
      case 'csv': return 'search-csv';
      default: return 'search-generic';
    }
  };

  return (
    <div className="search-page-container">
      {/* Title */}
      <div className="search-header-block">
        <h1 className="search-page-title">Semantic Search</h1>
        <p className="search-page-desc">Query document embeddings globally across all connected silos</p>
      </div>

      {/* Vector search input */}
      <form onSubmit={handleSubmit} className="search-form-row">
        <div className="search-input-wrapper-inner card-premium glow-primary">
          <Search size={20} className="search-bar-icon" />
          <input 
            type="text" 
            placeholder="Type a concept, phrase, or keyword (e.g. SOC2 device requirements...)" 
            className="search-input-field"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button 
            type="submit" 
            variant="primary" 
            size="md"
            disabled={!query.trim()}
          >
            Vector Query
          </Button>
        </div>
      </form>

      {/* Results Viewport */}
      <div className="search-results-section animate-fade-in">
        {loading ? (
          <div className="search-loading-skeletons">
            {[1, 2, 3].map((n) => (
              <div key={n} className="card skeleton-card-result">
                <div className="skel-row-top">
                  <Skeleton variant="circle" width={32} height={32} />
                  <Skeleton variant="text" width={240} height={16} />
                  <Skeleton variant="rect" width={64} height={20} className="skel-ml" />
                </div>
                <Skeleton variant="text" width="100%" height={12} />
                <Skeleton variant="text" width="90%" height={12} />
              </div>
            ))}
          </div>
        ) : results.length === 0 ? (
          <div className="search-empty-state">
            {hasSearched ? (
              <div className="empty-results-box">
                <FolderSearch size={48} className="empty-search-icon" />
                <h3 className="empty-search-title">No matching concepts</h3>
                <p className="empty-search-desc">
                  Our semantic index couldn&apos;t map embeddings close enough to your search term. Try simplifying your query.
                </p>
              </div>
            ) : (
              <div className="search-guidance-box card">
                <HelpCircle size={32} className="guidance-icon" />
                <h3 className="guidance-title">How does Semantic Search work?</h3>
                <p className="guidance-desc">
                  Unlike keyword lookups, semantic search generates vector embeddings of your files and prompts using OpenAI model encoders. It maps them in multi-dimensional space, yielding results based on contextual concept similarity.
                </p>
                <div className="guidance-chips-row">
                  <button type="button" className="guidance-pill" onClick={() => { setQuery('SOC2 Compliance'); performSearch('SOC2 Compliance'); }}>{"SOC2 Compliance"}</button>
                  <button type="button" className="guidance-pill" onClick={() => { setQuery('Home office chair stipend'); performSearch('Home office chair stipend'); }}>{"Workspace Stipends"}</button>
                  <button type="button" className="guidance-pill" onClick={() => { setQuery('Helm deploy runbook'); performSearch('Helm deploy runbook'); }}>{"Kubernetes runbook"}</button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="search-results-list">
            <div className="results-count-bar">
              <Sparkles size={14} className="count-sparkle-icon" />
              <span>Found {results.length} relevant context chunks matching <b>&ldquo;{query}&rdquo;</b></span>
            </div>

            <div className="results-grid">
              {results.map((res) => (
                <div key={res.id} className="card result-card-item">
                  {/* Top line */}
                  <div className="result-header-row">
                    <div className={`result-file-wrapper ${getFileStyle(res.fileType)}`}>
                      <FileText size={16} />
                    </div>
                    <div className="result-title-meta">
                      <h4 className="result-doc-name">{res.documentTitle}</h4>
                      <p className="result-doc-sub">{res.category} &bull; {new Date(res.uploadedAt).toLocaleDateString()}</p>
                    </div>
                    <Badge variant="ai" className="result-score-badge">
                      {res.relevanceScore}% match
                    </Badge>
                  </div>

                  {/* Excerpt */}
                  <div 
                    className="result-excerpt-box"
                    dangerouslySetInnerHTML={{ __html: `"${res.highlightedExcerpt}"` }}
                  />

                  {/* Tags & Action */}
                  <div className="result-footer-row">
                    <div className="result-tags">
                      {res.tags.map(t => (
                        <span 
                          key={t.id} 
                          className="result-tag-pill"
                          style={{ backgroundColor: `${t.color}12`, color: t.color }}
                        >
                          {t.name}
                        </span>
                      ))}
                    </div>
                    
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      icon={<ArrowRight size={14} />} 
                      iconPosition="right"
                      onClick={() => alert(`Redirecting to document index page for ${res.documentTitle}`)}
                    >
                      Inspect Source
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style jsx global>{`
        .search-page-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .search-header-block {
          margin-bottom: 0.5rem;
        }

        .search-page-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #ffffff;
        }

        .search-page-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        /* Search input bar */
        .search-form-row {
          width: 100%;
        }

        .search-input-wrapper-inner {
          display: flex;
          align-items: center;
          background-color: var(--bg-surface);
          border: 1px solid var(--border-muted);
          border-radius: var(--radius-lg);
          padding: 0.5rem 0.75rem;
          gap: 12px;
        }

        .search-bar-icon {
          color: var(--text-secondary);
          margin-left: 8px;
        }

        .search-input-field {
          flex: 1;
          background: none;
          border: none;
          color: var(--text-primary);
          font-family: var(--font-sans);
          font-size: 1.05rem;
          outline: none;
          padding: 8px 0;
        }

        .search-input-field::placeholder {
          color: var(--text-muted);
        }

        /* Results panel */
        .search-results-section {
          margin-top: 1rem;
        }

        /* Skeletons */
        .search-loading-skeletons {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .skeleton-card-result {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 1.5rem;
        }

        .skel-row-top {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .skel-ml {
          margin-left: auto;
        }

        /* Guidance box */
        .search-guidance-box {
          padding: 3rem 2rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .guidance-icon {
          color: var(--accent-primary);
        }

        .guidance-title {
          font-size: 1.15rem;
          font-weight: 600;
          color: #ffffff;
        }

        .guidance-desc {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 0.75rem;
        }

        .guidance-chips-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
        }

        .guidance-pill {
          background-color: var(--bg-elevated);
          border: 1px solid var(--border-muted);
          color: var(--text-secondary);
          border-radius: 9999px;
          padding: 0.35rem 0.85rem;
          font-size: 0.82rem;
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .guidance-pill:hover {
          border-color: var(--accent-ai);
          color: var(--text-primary);
        }

        /* Count bar */
        .results-count-bar {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 1.25rem;
        }

        .count-sparkle-icon {
          color: var(--accent-ai);
          animation: float 3s ease-in-out infinite;
        }

        /* Result cards styling */
        .results-grid {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .result-card-item {
          padding: 1.5rem;
        }

        .result-header-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 1rem;
        }

        .result-file-wrapper {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .search-pdf { background-color: rgba(239, 68, 68, 0.12); color: #ef4444; }
        .search-word { background-color: rgba(59, 130, 246, 0.12); color: #3b82f6; }
        .search-text { background-color: rgba(95, 98, 241, 0.12); color: var(--accent-primary); }
        .search-csv { background-color: rgba(16, 185, 129, 0.12); color: #10b981; }
        .search-generic { background-color: rgba(148, 163, 184, 0.12); color: #94a3b8; }

        .result-title-meta {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .result-doc-name {
          font-size: 0.95rem;
          font-weight: 600;
          color: #ffffff;
        }

        .result-doc-sub {
          font-size: 0.78rem;
          color: var(--text-muted);
        }

        .result-score-badge {
          margin-left: auto;
        }

        .result-excerpt-box {
          font-size: 0.92rem;
          color: var(--text-secondary);
          line-height: 1.55;
          margin-bottom: 1.25rem;
          padding-left: 4px;
        }

        /* Styling matching elements */
        .highlight-search-term {
          background-color: var(--accent-primary-glow);
          color: #ffffff;
          padding: 1px 4px;
          border-radius: 3px;
          border-bottom: 1px solid var(--accent-primary);
          font-weight: 600;
        }

        .result-footer-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid var(--border-muted);
          padding-top: 0.88rem;
        }

        .result-tags {
          display: flex;
          gap: 6px;
        }

        .result-tag-pill {
          font-size: 0.72rem;
          font-weight: 600;
          padding: 1px 8px;
          border-radius: 4px;
        }

        /* Empty search */
        .empty-results-box {
          text-align: center;
          padding: 4rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .empty-search-icon {
          color: var(--text-muted);
        }

        .empty-search-title {
          font-size: 1.1rem;
          font-weight: 600;
          color: #ffffff;
        }

        .empty-search-desc {
          font-size: 0.88rem;
          color: var(--text-secondary);
          max-width: 440px;
        }
      `}</style>
    </div>
  );
}
