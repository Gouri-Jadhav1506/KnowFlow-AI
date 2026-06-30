// src/components/landing/Features.tsx
'use client';

import React from 'react';
import { 
  FolderSearch, 
  Bot, 
  Workflow, 
  Fingerprint, 
  Compass, 
  Layers 
} from 'lucide-react';

export const Features: React.FC = () => {
  const featureList = [
    {
      icon: <Bot size={24} className="feature-icon-ai" />,
      title: 'Streaming Conversational AI',
      desc: 'Interact with your corporate knowledge using modern LLMs. Answers stream in real-time with full inline document formatting.'
    },
    {
      icon: <FolderSearch size={24} className="feature-icon-primary" />,
      title: 'Hybrid Semantic Search',
      desc: 'Find critical information by concept, meaning, and taxonomy — not just keywords. Powered by low-latency vector embeddings.'
    },
    {
      icon: <Workflow size={24} className="feature-icon-success" />,
      title: 'Notion & Drive Syncing',
      desc: 'Seamless continuous background syncing. Drag files in manually, or establish automatic background integration jobs.'
    },
    {
      icon: <Fingerprint size={24} className="feature-icon-purple" />,
      title: 'Full Source Attribution',
      desc: 'Never trust hallucinated data. Every answer includes verifiable PDF and markdown source citation cards with page numbers.'
    },
    {
      icon: <Compass size={24} className="feature-icon-warning" />,
      title: 'Workspace Taxonomy',
      desc: 'Organize files into collections, add metadata tags, and filter content libraries efficiently by status and upload date.'
    },
    {
      icon: <Layers size={24} className="feature-icon-primary" />,
      title: 'Enterprise RBAC Controls',
      desc: 'Secure data boundaries. Restrict documents to specific teams (Engineering, HR, Executive) using role-based permissions.'
    }
  ];

  return (
    <section className="features-section" id="features">
      <div className="features-header">
        <span className="features-tag">Platform Pillars</span>
        <h2 className="features-title">Engineered for Technical Workspaces</h2>
        <p className="features-subtitle">
          Eliminate internal communication silos and duplicate slack threads. Get precise answers from corporate runbooks in seconds.
        </p>
      </div>

      <div className="features-grid">
        {featureList.map((feat, idx) => (
          <div key={idx} className="card card-premium feature-card">
            <div className="feature-icon-container">
              {feat.icon}
            </div>
            <h3 className="feature-card-title">{feat.title}</h3>
            <p className="feature-card-desc">{feat.desc}</p>
          </div>
        ))}
      </div>

      <style jsx global>{`
        .features-section {
          padding: 6rem 2rem;
          position: relative;
          background-color: var(--bg-base);
          border-top: 1px solid var(--border-muted);
        }

        .features-header {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 4rem auto;
        }

        .features-tag {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--accent-primary);
          display: inline-block;
          margin-bottom: 0.75rem;
        }

        .features-title {
          font-size: 2.25rem;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 1rem;
        }

        .features-subtitle {
          font-size: 1.05rem;
          color: var(--text-secondary);
        }

        .features-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 1.5rem;
        }

        .feature-card {
          padding: 2.25rem;
          transition: all var(--transition-normal);
        }

        .feature-card:hover {
          transform: translateY(-4px);
        }

        .feature-icon-container {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          background-color: var(--bg-elevated);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          border: 1px solid var(--border-muted);
        }

        /* Feature Icon accent colors */
        .feature-icon-ai { color: var(--accent-ai); }
        .feature-icon-primary { color: var(--accent-primary); }
        .feature-icon-success { color: var(--accent-success); }
        .feature-icon-purple { color: var(--accent-purple); }
        .feature-icon-warning { color: var(--accent-warning); }

        .feature-card-title {
          font-size: 1.2rem;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 0.75rem;
        }

        .feature-card-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }
      `}</style>
    </section>
  );
};
