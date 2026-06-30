// src/components/dashboard/UsageChart.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { mockUsageData } from '@/lib/mock-data';

export const UsageChart: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="chart-placeholder">
        <div className="chart-shimmer animate-shimmer" />
      </div>
    );
  }

  // Custom tooltips matching theme
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="chart-tooltip-box">
          <p className="tooltip-date">{payload[0].payload.date}</p>
          <p className="tooltip-stat val-queries">
            Queries: <span className="tooltip-val">{payload[0].value}</span>
          </p>
          <p className="tooltip-stat val-uploads">
            Uploads: <span className="tooltip-val">{payload[1]?.value || 0}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-card-container">
      <div className="chart-title-section">
        <h3 className="chart-headline">System Usage Trends</h3>
        <p className="chart-subtitle">Queries processed & documents uploaded</p>
      </div>

      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={mockUsageData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorQueries" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.25}/>
                <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorUploads" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent-ai)" stopOpacity={0.25}/>
                <stop offset="95%" stopColor="var(--accent-ai)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-muted)" vertical={false} />
            <XAxis 
              dataKey="date" 
              stroke="var(--text-muted)" 
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="var(--text-muted)" 
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="queries" 
              stroke="var(--accent-primary)" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorQueries)" 
            />
            <Area 
              type="monotone" 
              dataKey="uploads" 
              stroke="var(--accent-ai)" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorUploads)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <style jsx global>{`
        .chart-card-container {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-muted);
          border-radius: var(--radius-lg);
          padding: 1.5rem;
          height: 100%;
        }

        .chart-title-section {
          margin-bottom: 1.5rem;
        }

        .chart-headline {
          font-size: 1rem;
          font-weight: 600;
          color: #ffffff;
        }

        .chart-subtitle {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .chart-wrapper {
          width: 100%;
          height: 240px;
        }

        /* Tooltip styling */
        .chart-tooltip-box {
          background-color: var(--bg-elevated);
          border: 1px solid var(--border-active);
          border-radius: var(--radius-md);
          padding: 0.75rem;
          box-shadow: var(--shadow-md);
        }

        .tooltip-date {
          font-size: 0.8rem;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 6px;
        }

        .tooltip-stat {
          font-size: 0.75rem;
          font-weight: 500;
          margin-bottom: 2px;
        }

        .val-queries { color: var(--accent-primary); }
        .val-uploads { color: var(--accent-ai); }

        .tooltip-val {
          color: #ffffff;
          font-weight: 600;
        }

        /* Shimmer placeholder */
        .chart-placeholder {
          height: 310px;
          border: 1px solid var(--border-muted);
          background-color: var(--bg-surface);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }

        .chart-shimmer {
          width: 100%;
          height: 100%;
        }
      `}</style>
    </div>
  );
};
