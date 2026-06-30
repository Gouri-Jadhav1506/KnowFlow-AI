// src/components/layout/Sidebar.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  FolderLock, 
  MessageSquareCode, 
  Search, 
  Settings, 
  Sparkles,
  ChevronRight,
  LogOut,
  HelpCircle
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Badge } from '../ui/Badge';

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { chatSessions, setCurrentChatSessionId } = useApp();

  // If on landing page (marketing), don't show the dashboard sidebar
  if (pathname === '/') return null;

  const mainNavItems = [
    { name: 'Dashboard', href: '/dashboard', icon: <LayoutDashboard size={18} /> },
    { name: 'Knowledge Base', href: '/knowledge-base', icon: <FolderLock size={18} /> },
    { name: 'AI Chat Space', href: '/chat', icon: <MessageSquareCode size={18} />, badge: 'AI' },
    { name: 'Semantic Search', href: '/search', icon: <Search size={18} /> },
    { name: 'Settings', href: '/settings', icon: <Settings size={18} /> },
  ];

  const handleChatSessionClick = (sessionId: string) => {
    setCurrentChatSessionId(sessionId);
    router.push('/chat');
  };

  return (
    <aside className="sidebar-container">
      {/* Platform Logo */}
      <div className="sidebar-logo-section">
        <Link href="/" className="sidebar-logo-link">
          <div className="logo-sparkle-bg">
            <Sparkles size={16} className="logo-sparkle-icon" />
          </div>
          <span className="logo-text">KnowFlow <span className="logo-text-suffix">AI</span></span>
        </Link>
      </div>

      {/* Main Navigation */}
      <nav className="sidebar-nav-section">
        <span className="section-title">Navigation</span>
        <ul className="nav-list">
          {mainNavItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname?.startsWith(item.href));
            return (
              <li key={item.name}>
                <Link 
                  href={item.href} 
                  className={`nav-item ${isActive ? 'nav-item-active' : ''}`}
                >
                  <span className="nav-item-icon">{item.icon}</span>
                  <span className="nav-item-name">{item.name}</span>
                  {item.badge && (
                    <Badge variant="ai" className="nav-item-badge">{item.badge}</Badge>
                  )}
                  {isActive && <ChevronRight size={14} className="nav-item-chevron" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Recents Chat Space */}
      <div className="sidebar-recent-chats">
        <span className="section-title">Recent Chats</span>
        <ul className="recent-chats-list">
          {chatSessions.slice(0, 4).map((session) => (
            <li key={session.id}>
              <button 
                onClick={() => handleChatSessionClick(session.id)}
                className="recent-chat-item"
                title={session.title}
              >
                <MessageSquareCode size={14} className="recent-chat-icon" />
                <span className="recent-chat-title">{session.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* User Session profile */}
      <div className="sidebar-footer">
        <div className="user-profile-widget">
          <div className="user-avatar-circle">SC</div>
          <div className="user-profile-meta">
            <span className="user-profile-name">Sarah Connor</span>
            <span className="user-profile-role">Workspace Admin</span>
          </div>
        </div>
        <div className="sidebar-footer-actions">
          <Link href="/settings" className="footer-action-btn" title="Help & Support">
            <HelpCircle size={16} />
          </Link>
          <Link href="/" className="footer-action-btn logout-btn" title="Logout & Exit">
            <LogOut size={16} />
          </Link>
        </div>
      </div>

      <style jsx global>{`
        .sidebar-container {
          width: 260px;
          height: 100vh;
          background-color: var(--bg-surface);
          border-right: 1px solid var(--border-muted);
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
          z-index: 10;
        }

        .sidebar-logo-section {
          padding: 1.5rem;
          border-bottom: 1px solid var(--border-muted);
        }

        .sidebar-logo-link {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }

        .logo-sparkle-bg {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-sm);
          background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-ai) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px var(--accent-primary-glow);
        }

        .logo-sparkle-icon {
          color: #ffffff;
        }

        .logo-text {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
          letter-spacing: -0.02em;
        }

        .logo-text-suffix {
          color: var(--accent-ai);
          font-weight: 800;
        }

        .section-title {
          display: block;
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
          margin-bottom: 0.75rem;
          padding: 0 1.25rem;
        }

        .sidebar-nav-section {
          padding: 1.5rem 0.5rem;
        }

        .nav-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          padding: 0.6rem 1rem;
          color: var(--text-secondary);
          border-radius: var(--radius-md);
          font-weight: 500;
          font-size: 0.92rem;
          transition: all var(--transition-fast);
          position: relative;
        }

        .nav-item:hover {
          background-color: var(--bg-elevated);
          color: var(--text-primary);
        }

        .nav-item-active {
          background-color: var(--accent-primary-glow);
          color: var(--text-primary);
          font-weight: 600;
        }

        .nav-item-active::before {
          content: '';
          position: absolute;
          left: 0;
          top: 25%;
          height: 50%;
          width: 3px;
          background-color: var(--accent-primary);
          border-radius: 0 4px 4px 0;
        }

        .nav-item-icon {
          margin-right: 12px;
          display: flex;
          align-items: center;
          color: inherit;
        }

        .nav-item-name {
          flex: 1;
        }

        .nav-item-badge {
          margin-left: 8px;
        }

        .nav-item-chevron {
          margin-left: 8px;
          opacity: 0.6;
          color: var(--text-secondary);
        }

        .sidebar-recent-chats {
          flex: 1;
          padding: 0.5rem 0.5rem 1.5rem 0.5rem;
          border-top: 1px solid var(--border-muted);
          overflow-y: auto;
          display: flex;
          flex-direction: column;
        }

        .sidebar-recent-chats .section-title {
          margin-top: 1rem;
        }

        .recent-chats-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .recent-chat-item {
          width: 100%;
          background: none;
          border: none;
          display: flex;
          align-items: center;
          padding: 0.5rem 1rem;
          color: var(--text-secondary);
          border-radius: var(--radius-md);
          font-size: 0.85rem;
          text-align: left;
          cursor: pointer;
          transition: all var(--transition-fast);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .recent-chat-item:hover {
          background-color: var(--bg-elevated);
          color: var(--text-primary);
        }

        .recent-chat-icon {
          margin-right: 10px;
          flex-shrink: 0;
          opacity: 0.6;
        }

        .recent-chat-title {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          flex: 1;
        }

        .sidebar-footer {
          padding: 1rem;
          border-top: 1px solid var(--border-muted);
          background-color: #090a0f;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .user-profile-widget {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .user-avatar-circle {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background-color: var(--accent-primary);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.85rem;
          box-shadow: 0 0 10px rgba(95, 98, 241, 0.2);
        }

        .user-profile-meta {
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .user-profile-name {
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--text-primary);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .user-profile-role {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .sidebar-footer-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 4px;
        }

        .footer-action-btn {
          color: var(--text-muted);
          transition: color var(--transition-fast);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
        }

        .footer-action-btn:hover {
          color: var(--text-primary);
        }

        .logout-btn:hover {
          color: var(--accent-error);
        }
      `}</style>
    </aside>
  );
};
