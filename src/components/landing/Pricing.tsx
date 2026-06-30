// src/components/landing/Pricing.tsx
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Check } from 'lucide-react';
import { Button } from '../ui/Button';

export const Pricing: React.FC = () => {
  const router = useRouter();

  const pricingTiers = [
    {
      name: 'Starter',
      price: '$0',
      period: 'forever free',
      desc: 'Ideal for small groups getting started with search.',
      features: [
        'Up to 15 document uploads',
        '100 queries / month limit',
        'Single workspace channel',
        'Basic keyword filtering',
        'Standard community support'
      ],
      buttonText: 'Get Started Free',
      premium: false
    },
    {
      name: 'Team Pro',
      price: '$79',
      period: 'per month',
      desc: 'Perfect for fast-growing companies and remote teams.',
      features: [
        'Unlimited document uploads',
        'Unlimited AI chat queries',
        '5 synced workspaces',
        'Semantic search filters',
        'Notion & Google Drive sync stubs',
        'Priority email support (under 4h)'
      ],
      buttonText: 'Start 14-day Trial',
      premium: true
    },
    {
      name: 'Enterprise',
      price: '$299',
      period: 'per month',
      desc: 'Advanced controls, custom roles, and security guarantees.',
      features: [
        'Unlimited everything',
        'Custom fine-tuned RAG contexts',
        'Full Role-Based Access Control',
        'SOC2 audit access reports',
        'Custom branding stubs',
        'Dedicated success manager'
      ],
      buttonText: 'Contact Sales',
      premium: false
    }
  ];

  return (
    <section className="pricing-section" id="pricing">
      <div className="pricing-header">
        <span className="pricing-tag">Pricing Plans</span>
        <h2 className="pricing-title">Simple, Flexible SaaS Pricing</h2>
        <p className="pricing-subtitle">
          Scale your knowledge hub as your company grows. Cancel or change plans anytime.
        </p>
      </div>

      <div className="pricing-grid">
        {pricingTiers.map((tier, idx) => (
          <div 
            key={idx} 
            className={`card pricing-card ${tier.premium ? 'card-premium recommended-card' : ''}`}
          >
            {tier.premium && <span className="recommended-badge">Most Popular</span>}
            
            <div className="card-header-info">
              <h3 className="tier-name">{tier.name}</h3>
              <div className="price-row">
                <span className="price-num">{tier.price}</span>
                <span className="price-period">/ {tier.period}</span>
              </div>
              <p className="tier-desc">{tier.desc}</p>
            </div>

            <ul className="tier-features-list">
              {tier.features.map((feature, fIdx) => (
                <li key={fIdx} className="feature-item">
                  <Check size={16} className="feature-check-icon" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="tier-cta-container">
              <Button 
                variant={tier.premium ? 'primary' : 'outline'} 
                className="tier-cta-btn"
                onClick={() => router.push('/dashboard')}
              >
                {tier.buttonText}
              </Button>
            </div>
          </div>
        ))}
      </div>

      <style jsx global>{`
        .pricing-section {
          padding: 6rem 2rem;
          background-color: #08090d;
          border-top: 1px solid var(--border-muted);
          position: relative;
        }

        .pricing-header {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 4rem auto;
        }

        .pricing-tag {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--accent-ai);
          display: inline-block;
          margin-bottom: 0.75rem;
        }

        .pricing-title {
          font-size: 2.25rem;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 1rem;
        }

        .pricing-subtitle {
          font-size: 1.05rem;
          color: var(--text-secondary);
        }

        .pricing-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 2rem;
          align-items: stretch;
        }

        .pricing-card {
          display: flex;
          flex-direction: column;
          padding: 2.5rem 2rem;
          position: relative;
        }

        .recommended-card {
          border-color: rgba(95, 98, 241, 0.4);
          transform: scale(1.02);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.6);
        }

        .recommended-badge {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-ai) 100%);
          color: #ffffff;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 2px 12px;
          border-radius: 9999px;
          letter-spacing: 0.02em;
          box-shadow: 0 4px 10px rgba(95, 98, 241, 0.35);
        }

        .card-header-info {
          margin-bottom: 2rem;
        }

        .tier-name {
          font-size: 1.25rem;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 0.75rem;
        }

        .price-row {
          display: flex;
          align-items: baseline;
          margin-bottom: 1rem;
        }

        .price-num {
          font-size: 2.75rem;
          font-weight: 800;
          color: #ffffff;
          letter-spacing: -0.02em;
        }

        .price-period {
          font-size: 0.88rem;
          color: var(--text-secondary);
          margin-left: 6px;
        }

        .tier-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .tier-features-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 2.5rem;
          flex: 1;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .feature-check-icon {
          color: var(--accent-ai);
          flex-shrink: 0;
        }

        .tier-cta-container {
          margin-top: auto;
        }

        .tier-cta-btn {
          width: 100%;
        }

        @media (max-width: 1024px) {
          .recommended-card {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
};
