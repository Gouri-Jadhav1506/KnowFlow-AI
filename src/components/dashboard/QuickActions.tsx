// src/components/dashboard/QuickActions.tsx
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Upload, MessageSquare, Key, Network } from 'lucide-react';
import { Button } from '../ui/Button';

export const QuickActions: React.FC = () => {
  const router = useRouter();

  return (
    <div className="card quick-actions-card">
      <div className="quick-title-section">
        <h3 className="quick-headline">Quick Actions</h3>
        <p className="quick-subtitle">Standard operations and integration helpers</p>
      </div>

      <div className="quick-buttons-grid">
        <Button 
          variant="ai" 
          icon={<MessageSquare size={16} />} 
          onClick={() => router.push('/chat')}
          className="quick-action-btn"
        >
          Ask Workspace AI
        </Button>

        <Button 
          variant="secondary" 
          icon={<Upload size={16} />} 
          onClick={() => router.push('/knowledge-base')}
          className="quick-action-btn"
        >
          Upload New Files
        </Button>

        <Button 
          variant="secondary" 
          icon={<Key size={16} />} 
          onClick={() => router.push('/settings')}
          className="quick-action-btn"
        >
          Manage API Keys
        </Button>

        <Button 
          variant="secondary" 
          icon={<Network size={16} />} 
          onClick={() => router.push('/settings')}
          className="quick-action-btn"
        >
          Configure Sync stubs
        </Button>
      </div>

      <style jsx global>{`
        .quick-actions-card {
          padding: 1.5rem;
          background-color: var(--bg-surface);
          border: 1px solid var(--border-muted);
          border-radius: var(--radius-lg);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .quick-title-section {
          margin-bottom: 1.25rem;
        }

        .quick-headline {
          font-size: 1rem;
          font-weight: 600;
          color: #ffffff;
        }

        .quick-subtitle {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .quick-buttons-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.75rem;
        }

        .quick-action-btn {
          width: 100%;
          justify-content: flex-start !important;
          padding-left: 1rem !important;
        }
      `}</style>
    </div>
  );
};
