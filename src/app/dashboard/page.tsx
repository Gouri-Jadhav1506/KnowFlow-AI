// src/app/dashboard/page.tsx
'use client';

import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { StatsCards } from '@/components/dashboard/StatsCards';
import { UsageChart } from '@/components/dashboard/UsageChart';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { Button } from '@/components/ui/Button';

export default function DashboardPage() {
  const router = useRouter();

  return (
    <div className="dashboard-page-container">
      {/* Welcome Banner */}
      <div className="welcome-banner card-premium glow-primary">
        <div className="banner-content">
          <div className="banner-badge">
            <Sparkles size={14} className="banner-sparkle" />
            <span>AI Indexing Engine Online</span>
          </div>
          <h2 className="banner-title">Welcome to your Knowledge Control Hub</h2>
          <p className="banner-subtitle">
            Search documents semantically, build conversational AI pipelines, and coordinate internal runbooks effortlessly.
          </p>
        </div>
        <Button 
          variant="primary" 
          icon={<ArrowRight size={16} />} 
          iconPosition="right"
          onClick={() => router.push('/chat')}
        >
          Ask Anything
        </Button>
      </div>

      {/* Stats Cards Section */}
      <StatsCards />

      {/* Visual Workspace Grid */}
      <div className="dashboard-grid">
        <div className="grid-left-col">
          <UsageChart />
        </div>
        <div className="grid-right-col">
          <QuickActions />
          <ActivityFeed />
        </div>
      </div>

      <style jsx global>{`
        .dashboard-page-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        /* Welcome Banner Card */
        .welcome-banner {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-muted);
          border-radius: var(--radius-lg);
          padding: 2.25rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 2rem;
          position: relative;
          overflow: hidden;
        }

        .banner-content {
          max-width: 600px;
          position: relative;
          z-index: 2;
        }

        .banner-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background-color: var(--accent-primary-glow);
          color: var(--accent-ai);
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.25rem 0.6rem;
          border-radius: 9999px;
          margin-bottom: 1rem;
          border: 1px solid rgba(0, 242, 254, 0.25);
        }

        .banner-sparkle {
          animation: float 4s ease-in-out infinite;
        }

        .banner-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.5rem;
          letter-spacing: -0.02em;
        }

        .banner-subtitle {
          font-size: 0.92rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        /* Bottom Grid Layout */
        .dashboard-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 1.5rem;
        }

        .grid-left-col {
          display: flex;
          flex-direction: column;
        }

        .grid-right-col {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        @media (max-width: 1024px) {
          .welcome-banner {
            flex-direction: column;
            align-items: flex-start;
            gap: 1.5rem;
          }

          .dashboard-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
