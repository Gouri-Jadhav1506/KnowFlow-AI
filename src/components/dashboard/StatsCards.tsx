// src/components/dashboard/StatsCards.tsx
'use client';

import React from 'react';
import { Files, MessageSquare, Users, HardDrive } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatBytes } from '@/lib/utils';

export const StatsCards: React.FC = () => {
  const { documents } = useApp();

  const indexedCount = documents.filter(d => d.status === 'indexed').length;
  const processingCount = documents.filter(d => d.status === 'processing').length;

  const totalBytes = documents.reduce((acc, doc) => acc + doc.fileSize, 0);

  const stats = [
    {
      title: 'Documents Indexed',
      value: indexedCount,
      subtext: processingCount > 0 ? `${processingCount} processing` : 'All systems synchronized',
      icon: <Files size={20} className="stat-icon-primary" />,
      glow: false
    },
    {
      title: 'Queries Answered',
      value: 1248,
      subtext: '+12% increase this week',
      icon: <MessageSquare size={20} className="stat-icon-ai" />,
      glow: true
    },
    {
      title: 'Connected Members',
      value: 3,
      subtext: '2 editors, 1 admin',
      icon: <Users size={20} className="stat-icon-purple" />,
      glow: false
    },
    {
      title: 'Vector Storage Used',
      value: formatBytes(totalBytes),
      subtext: 'Of 10 GB workspace quota',
      icon: <HardDrive size={20} className="stat-icon-success" />,
      glow: false
    }
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat, idx) => (
        <div 
          key={idx} 
          className={`card stat-card ${stat.glow ? 'card-premium glow-primary' : ''}`}
        >
          <div className="stat-header">
            <span className="stat-title">{stat.title}</span>
            <div className="stat-icon-wrapper">
              {stat.icon}
            </div>
          </div>

          <div className="stat-value-container">
            <span className="stat-value">{stat.value}</span>
            <span className="stat-subtext">{stat.subtext}</span>
          </div>
        </div>
      ))}

      <style jsx global>{`
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .stat-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 140px;
        }

        .stat-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .stat-title {
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .stat-icon-wrapper {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-sm);
          background-color: var(--bg-elevated);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-muted);
        }

        .stat-icon-primary { color: var(--accent-primary); }
        .stat-icon-ai { color: var(--accent-ai); }
        .stat-icon-purple { color: var(--accent-purple); }
        .stat-icon-success { color: var(--accent-success); }

        .stat-value-container {
          display: flex;
          flex-direction: column;
        }

        .stat-value {
          font-size: 1.8rem;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.15;
          margin-bottom: 4px;
        }

        .stat-subtext {
          font-size: 0.78rem;
          color: var(--text-muted);
          font-weight: 500;
        }
      `}</style>
    </div>
  );
};
