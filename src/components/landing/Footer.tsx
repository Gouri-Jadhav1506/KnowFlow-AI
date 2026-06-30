// src/components/landing/Footer.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, Github, Twitter, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="landing-footer">
      <div className="footer-top-row">
        <div className="footer-brand-info">
          <div className="footer-logo">
            <div className="logo-sparkle-mini">
              <Sparkles size={12} className="logo-sparkle-icon" />
            </div>
            <span className="logo-text-footer">KnowFlow <span className="text-ai">AI</span></span>
          </div>
          <p className="footer-brand-tagline">
            Secure, low-latency conversational Retrieval-Augmented Generation for enterprise workspace files.
          </p>
        </div>

        <div className="footer-links-grid">
          <div className="footer-links-col">
            <span className="footer-col-header">Product</span>
            <Link href="#features" className="footer-link">Features</Link>
            <Link href="#pricing" className="footer-link">Pricing</Link>
            <Link href="/dashboard" className="footer-link">Dashboard</Link>
            <Link href="/chat" className="footer-link">AI Chat</Link>
          </div>

          <div className="footer-links-col">
            <span className="footer-col-header">Integrations</span>
            <Link href="/settings" className="footer-link">Notion Connection</Link>
            <Link href="/settings" className="footer-link">Google Drive Sync</Link>
            <Link href="/settings" className="footer-link">Slack Slash Command</Link>
            <Link href="/settings" className="footer-link">API Access Keys</Link>
          </div>

          <div className="footer-links-col">
            <span className="footer-col-header">Company</span>
            <a href="#" className="footer-link">About Us</a>
            <a href="#" className="footer-link">Careers</a>
            <a href="#" className="footer-link">Blog</a>
            <a href="#" className="footer-link">Security Center</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom-row">
        <span className="copyright-text">
          &copy; {new Date().getFullYear()} KnowFlow AI Inc. All rights reserved.
        </span>

        <div className="social-links-row">
          <a href="#" className="social-icon" title="Twitter"><Twitter size={16} /></a>
          <a href="#" className="social-icon" title="LinkedIn"><Linkedin size={16} /></a>
          <a href="#" className="social-icon" title="GitHub"><Github size={16} /></a>
        </div>
      </div>

      <style jsx global>{`
        .landing-footer {
          background-color: var(--bg-base);
          border-top: 1px solid var(--border-muted);
          padding: 5rem 2rem 2.5rem 2rem;
          color: var(--text-secondary);
        }

        .footer-top-row {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          gap: 3rem;
          margin-bottom: 4rem;
        }

        .footer-brand-info {
          max-width: 320px;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 1.25rem;
        }

        .logo-sparkle-mini {
          width: 24px;
          height: 24px;
          border-radius: 4px;
          background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-ai) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo-text-footer {
          font-size: 1rem;
          font-weight: 700;
          color: #ffffff;
        }

        .text-ai {
          color: var(--accent-ai);
        }

        .footer-brand-tagline {
          font-size: 0.88rem;
          line-height: 1.6;
          color: var(--text-muted);
        }

        .footer-links-grid {
          display: flex;
          gap: 4rem;
        }

        .footer-links-col {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .footer-col-header {
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .footer-link {
          font-size: 0.88rem;
          color: var(--text-secondary);
          text-decoration: none;
          transition: color var(--transition-fast);
        }

        .footer-link:hover {
          color: #ffffff;
        }

        .footer-bottom-row {
          max-width: 1200px;
          margin: 0 auto;
          border-top: 1px solid var(--border-muted);
          padding-top: 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1.5rem;
        }

        .copyright-text {
          font-size: 0.82rem;
          color: var(--text-muted);
        }

        .social-links-row {
          display: flex;
          gap: 12px;
        }

        .social-icon {
          color: var(--text-muted);
          transition: color var(--transition-fast);
          display: flex;
          align-items: center;
        }

        .social-icon:hover {
          color: #ffffff;
        }

        @media (max-width: 768px) {
          .footer-top-row {
            flex-direction: column;
            gap: 2.5rem;
          }
          .footer-links-grid {
            flex-wrap: wrap;
            gap: 2rem;
          }
          .footer-bottom-row {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};
