// src/components/dashboard/ActivityFeed.tsx
'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { formatRelativeTime } from '@/lib/utils';
import { Upload, MessageSquare, UserPlus, Sparkles, FolderSearch } from 'lucide-react';

export const ActivityFeed: React.FC = () => {
  const { activity } = useApp();

  const getIcon = (type: string) => {
    switch (type) {
      case 'upload':
        return <Upload size={14} className="act-type-icon act-icon-upload" />;
      case 'query':
        return <MessageSquare size={14} className="act-type-icon act-icon-query" />;
      case 'invite':
        return <UserPlus size={14} className="act-type-icon act-icon-invite" />;
      case 'index_complete':
        return <Sparkles size={14} className="act-type-icon act-icon-index" />;
      case 'search':
        return <FolderSearch size={14} className="act-type-icon act-icon-search" />;
      default:
        return <Sparkles size={14} className="act-type-icon" />;
    }
  };

  return (
    <div className="activity-feed-card">
      <div className="activity-title-section">
        <h3 className="activity-headline">Workspace Activity</h3>
        <p className="activity-subtitle">Real-time status changes and user events</p>
      </div>

      <div className="activity-timeline-container">
        {activity.length === 0 ? (
          <div className="empty-activities">
            <span className="empty-activities-text">No activity recorded.</span>
          </div>
        ) : (
          <ul className="activity-timeline">
            {activity.slice(0, 5).map((act, index) => (
              <li key={act.id || index} className="activity-row">
                {/* Visual Connector Dot */}
                <div className="activity-visual-node">
                  <div className="activity-avatar" style={{ backgroundColor: act.user.avatarColor }}>
                    {act.user.avatarInitials}
                  </div>
                  <div className="icon-overlay-badge">
                    {getIcon(act.type)}
                  </div>
                </div>

                {/* Event Description */}
                <div className="activity-desc-container">
                  <p className="activity-desc-text">
                    <span className="act-username">{act.user.name}</span>{' '}
                    {act.description}
                  </p>
                  <span className="activity-time-stamp">{formatRelativeTime(act.timestamp)}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <style jsx global>{`
        .activity-feed-card {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-muted);
          border-radius: var(--radius-lg);
          padding: 1.5rem;
          height: 100%;
        }

        .activity-title-section {
          margin-bottom: 1.5rem;
        }

        .activity-headline {
          font-size: 1rem;
          font-weight: 600;
          color: #ffffff;
        }

        .activity-subtitle {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .activity-timeline-container {
          position: relative;
        }

        .empty-activities {
          text-align: center;
          padding: 2rem 0;
        }

        .empty-activities-text {
          font-size: 0.88rem;
          color: var(--text-muted);
        }

        .activity-timeline {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          position: relative;
        }

        .activity-timeline::before {
          content: '';
          position: absolute;
          left: 18px;
          top: 10px;
          bottom: 10px;
          width: 2px;
          background-color: var(--border-muted);
        }

        .activity-row {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
          position: relative;
        }

        .activity-visual-node {
          position: relative;
          z-index: 2;
          flex-shrink: 0;
        }

        .activity-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.78rem;
          font-weight: 700;
          color: #ffffff;
          box-shadow: 0 0 0 2px var(--bg-surface);
        }

        .icon-overlay-badge {
          position: absolute;
          bottom: -4px;
          right: -4px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background-color: var(--bg-elevated);
          border: 1px solid var(--border-muted);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .act-type-icon {
          width: 10px;
          height: 10px;
        }

        .act-icon-upload { color: var(--accent-success); }
        .act-icon-query { color: var(--accent-ai); }
        .act-icon-invite { color: var(--accent-purple); }
        .act-icon-index { color: var(--accent-primary); }
        .act-icon-search { color: var(--accent-primary); }

        .activity-desc-container {
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .activity-desc-text {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.45;
        }

        .act-username {
          color: var(--text-primary);
          font-weight: 600;
        }

        .activity-time-stamp {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 2px;
        }
      `}</style>
    </div>
  );
};
