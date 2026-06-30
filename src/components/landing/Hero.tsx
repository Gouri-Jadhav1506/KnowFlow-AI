// src/components/landing/Hero.tsx
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

export const Hero: React.FC = () => {
  const router = useRouter();

  return (
    <section className="hero-section">
      {/* Dynamic Background Orb */}
      <div className="hero-glowing-orb hero-orb-1" />
      <div className="hero-glowing-orb hero-orb-2" />

      {/* Content wrapper */}
      <div className="hero-content-container">
        <div className="badge-wrapper animate-slide-up">
          <Badge variant="ai" className="hero-badge" dot>
            <Sparkles size={12} className="inline-sparkle" /> Introducing KnowFlow Enterprise v2.0
          </Badge>
        </div>

        <h1 className="hero-main-title animate-slide-up delay-100">
          The Enterprise Knowledge Engine <br />
          <span className="gradient-text">Powered by AI and RAG</span>
        </h1>

        <p className="hero-subtitle animate-slide-up delay-200">
          Supercharge your organization&apos;s internal wiki. Upload PDFs, markdown tables, code templates, or sync with Notion, and start querying context instantly. Clean, secure, and ready for SOC2.
        </p>

        <div className="hero-actions animate-slide-up delay-300">
          <Button 
            variant="primary" 
            size="lg" 
            icon={<ArrowRight size={18} />} 
            iconPosition="right"
            onClick={() => router.push('/dashboard')}
          >
            Enter Dashboard
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => {
              const element = document.getElementById('pricing');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            View Pricing Tiers
          </Button>
        </div>

        <div className="hero-trust-indicators animate-slide-up delay-400">
          <div className="trust-item">
            <ShieldCheck size={16} className="trust-icon-success" />
            <span>SOC2 Type II Certified</span>
          </div>
          <div className="trust-item">
            <Zap size={16} className="trust-icon-ai" />
            <span><span className="highlight-text">50ms</span> Retrieval Latency</span>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .hero-section {
          position: relative;
          min-height: 90vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: 8rem 2rem 4rem 2rem;
          background: radial-gradient(circle at top, #0f111a 0%, #06070a 100%);
        }

        /* Floating background orbs */
        .hero-glowing-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(140px);
          opacity: 0.15;
          pointer-events: none;
        }

        .hero-orb-1 {
          top: 10%;
          left: 15%;
          width: 400px;
          height: 400px;
          background-color: var(--accent-primary);
          animation: float 10s ease-in-out infinite;
        }

        .hero-orb-2 {
          bottom: 15%;
          right: 15%;
          width: 500px;
          height: 500px;
          background-color: var(--accent-ai);
          animation: float 8s ease-in-out infinite alternate;
        }

        .hero-content-container {
          max-width: 900px;
          width: 100%;
          margin: 0 auto;
          text-align: center;
          position: relative;
          z-index: 2;
        }

        .badge-wrapper {
          display: flex;
          justify-content: center;
          margin-bottom: 2rem;
        }

        .hero-badge {
          padding: 0.4rem 1rem !important;
          font-size: 0.85rem !important;
        }

        .inline-sparkle {
          margin-right: 4px;
          animation: float 3s ease-in-out infinite;
        }

        .hero-main-title {
          font-size: 3.8rem;
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.03em;
          margin-bottom: 1.5rem;
          color: #ffffff;
        }

        .gradient-text {
          background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-ai) 50%, var(--accent-purple) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-size: 200% 200%;
          animation: gradientMesh 6s ease infinite;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          line-height: 1.7;
          color: var(--text-secondary);
          max-width: 720px;
          margin: 0 auto 2.5rem auto;
        }

        .hero-actions {
          display: flex;
          gap: 1.25rem;
          justify-content: center;
          margin-bottom: 4rem;
        }

        .hero-trust-indicators {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 2.5rem;
          border-top: 1px solid var(--border-muted);
          padding-top: 2rem;
          max-width: 500px;
          margin: 0 auto;
        }

        .trust-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.88rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .trust-icon-success {
          color: var(--accent-success);
        }

        .trust-icon-ai {
          color: var(--accent-ai);
        }

        .highlight-text {
          color: var(--text-primary);
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .hero-main-title {
            font-size: 2.5rem;
          }
          .hero-subtitle {
            font-size: 1.05rem;
          }
          .hero-actions {
            flex-direction: column;
            gap: 0.75rem;
            align-items: center;
          }
          .hero-trust-indicators {
            flex-direction: column;
            gap: 1rem;
          }
        }
      `}</style>
    </section>
  );
};
