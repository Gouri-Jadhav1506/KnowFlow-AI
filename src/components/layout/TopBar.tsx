// src/components/layout/TopBar.tsx
'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Bell, 
  Sparkles, 
  HelpCircle, 
  Search, 
  TrendingUp,
  Share2
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

export const TopBar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { setTriggerSearchQuery } = useApp();

  // If on landing, hide the bar
  if (pathname === '/') return null;

  // Derive page name from route
  const getPageTitle = () => {
    switch (pathname) {
      case '/dashboard': return 'Dashboard Overview';
      case '/knowledge-base': return 'Knowledge Documents';
      case '/chat': return 'AI Conversational Space';
      case '/search': return 'Semantic Vector Search';
      case '/settings': return 'Workspace Settings';
      default: return 'KnowFlow Workspace';
    }
  };

  const handleShortcutSearch = () => {
    setTriggerSearchQuery('');
    router.push('/search');
  };

  return (
    <header className="topbar-container">
      {/* Page Title / Context */}
      <div className="topbar-title-section">
        <h2 className="topbar-title">{getPageTitle()}</h2>
        <div className="workspace-badge-row">
          <Badge variant="outline" className="workspace-badge">knowflow-hq</Badge>
          <span className="workspace-status-dot" />
          <span className="workspace-status-text">Fully Synced</span>
        </div>
      </div>

      {/* Topbar Actions */}
      <div className="topbar-actions-section">
        {/* Global Search Hotkey Trigger */}
        <button className="topbar-search-trigger" onClick={handleShortcutSearch}>
          <Search size={14} className="search-trigger-icon" />
          <span className="search-trigger-placeholder">Search workspace...</span>
          <kbd className="search-trigger-kbd">Ctrl K</kbd>
        </button>

        {/* AI Performance Status */}
        <div className="ai-status-indicator">
          <Sparkles size={14} className="ai-status-icon" />
          <span className="ai-status-text">RAG v1.4 Active</span>
        </div>

        {/* Action Buttons */}
        <div className="header-icon-buttons">
          <button className="icon-btn" title="Activity Logs">
            <TrendingUp size={16} />
          </button>
          <button className="icon-btn" title="Workspace Notifications">
            <Bell size={16} />
            <span className="notification-badge-dot" />
          </button>
          <button className="icon-btn" title="Documentation">
            <HelpCircle size={16} />
          </button>
        </div>

        <Button 
          variant="primary" 
          size="sm" 
          icon={<Share2 size={14} />} 
          onClick={() => alert('Invite link copied to clipboard!')}
        >
          Share Workspace
        </Button>
      </div>

      <style jsx global>{`
        .topbar-container {
          height: 64px;
          border-bottom: 1px solid var(--border-muted);
          background-color: var(--bg-base);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 2.5rem;
          flex-shrink: 0;
        }

        .topbar-title-section {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .topbar-title {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .workspace-badge-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .workspace-status-dot {
          width: 6px;
          height: 6px;
          background-color: var(--accent-success);
          border-radius: 50%;
          display: inline-block;
          box-shadow: 0 0 8px var(--accent-success);
        }

        .workspace-status-text {
          font-size: 0.75rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .topbar-actions-section {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        /* Search Bar Trigger styling */
        .topbar-search-trigger {
          display: flex;
          align-items: center;
          background-color: var(--bg-surface);
          border: 1px solid var(--border-muted);
          border-radius: var(--radius-sm);
          padding: 0.35rem 0.6rem;
          cursor: pointer;
          transition: all var(--transition-fast);
          gap: 8px;
        }

        .topbar-search-trigger:hover {
          border-color: var(--border-active);
          background-color: var(--bg-elevated);
        }

        .search-trigger-icon {
          color: var(--text-secondary);
        }

        .search-trigger-placeholder {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-right: 1.5rem;
        }

        .search-trigger-kbd {
          background-color: var(--bg-elevated);
          border: 1px solid var(--border-muted);
          border-radius: 3px;
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-size: 0.7rem;
          padding: 0 4px;
        }

        /* AI Status chip */
        .ai-status-indicator {
          display: flex;
          align-items: center;
          gap: 6px;
          background-color: var(--accent-primary-glow);
          border: 1px solid rgba(95, 98, 241, 0.2);
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-sm);
        }

        .ai-status-icon {
          color: var(--accent-ai);
          animation: float 4s ease-in-out infinite;
        }

        .ai-status-text {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .header-icon-buttons {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .icon-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 8px;
          border-radius: var(--radius-sm);
          transition: all var(--transition-fast);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .icon-btn:hover {
          background-color: var(--bg-surface);
          color: var(--text-primary);
        }

        .notification-badge-dot {
          position: absolute;
          top: 6px;
          right: 6px;
          width: 5px;
          height: 5px;
          background-color: var(--accent-error);
          border-radius: 50%;
        }
      `}</style>
    </header>
  );
};
