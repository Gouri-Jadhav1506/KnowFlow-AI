// src/app/chat/page.tsx
'use client';

import React from 'react';
import { Plus, MessageSquare, Trash2, Calendar, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ChatWindow } from '@/components/chat/ChatWindow';
import { Button } from '@/components/ui/Button';

export default function ChatPage() {
  const { 
    chatSessions, 
    currentChatSessionId, 
    setCurrentChatSessionId, 
    createNewChatSession 
  } = useApp();

  const handleNewChat = () => {
    createNewChatSession();
  };

  return (
    <div className="chat-layout-grid animate-fade-in">
      {/* Threads list sidebar panel */}
      <div className="chat-threads-sidebar">
        <div className="sidebar-header-row">
          <h3 className="threads-heading">AI Chat Space</h3>
          <Button 
            variant="ai" 
            size="sm" 
            icon={<Plus size={14} />} 
            onClick={handleNewChat}
            className="new-thread-btn"
          >
            New Thread
          </Button>
        </div>

        <div className="threads-list-scroll">
          {chatSessions.length === 0 ? (
            <div className="empty-threads-view">
              <span className="empty-threads-lbl">No recent chat stubs</span>
            </div>
          ) : (
            <ul className="threads-list">
              {chatSessions.map((session) => {
                const isActive = session.id === currentChatSessionId;
                return (
                  <li key={session.id}>
                    <button
                      onClick={() => setCurrentChatSessionId(session.id)}
                      className={`thread-item-row ${isActive ? 'thread-active' : ''}`}
                    >
                      <div className="thread-item-meta">
                        <MessageSquare size={16} className="thread-icon" />
                        <div className="thread-text-block">
                          <span className="thread-title-lbl">{session.title}</span>
                          <span className="thread-desc-lbl">{session.lastMessage}</span>
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      {/* Main chat viewport */}
      <div className="chat-viewport-column">
        <ChatWindow />
      </div>

      <style jsx global>{`
        .chat-layout-grid {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 1.5rem;
          height: calc(100vh - 130px);
        }

        .chat-threads-sidebar {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-muted);
          border-radius: var(--radius-lg);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .sidebar-header-row {
          padding: 1.25rem 1rem;
          border-bottom: 1px solid var(--border-muted);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
        }

        .threads-heading {
          font-size: 0.9rem;
          font-weight: 700;
          color: #ffffff;
        }

        .new-thread-btn {
          padding: 0.35rem 0.65rem !important;
          font-size: 0.8rem !important;
        }

        .threads-list-scroll {
          flex: 1;
          overflow-y: auto;
          padding: 0.5rem;
        }

        .empty-threads-view {
          padding: 2rem 0;
          text-align: center;
        }

        .empty-threads-lbl {
          font-size: 0.82rem;
          color: var(--text-muted);
        }

        .threads-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .thread-item-row {
          width: 100%;
          background: none;
          border: none;
          padding: 0.65rem 0.88rem;
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
          text-align: left;
        }

        .thread-item-row:hover {
          background-color: var(--bg-elevated);
        }

        .thread-active {
          background-color: var(--accent-primary-glow) !important;
        }

        .thread-item-meta {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .thread-icon {
          color: var(--text-secondary);
          margin-top: 2px;
          flex-shrink: 0;
        }

        .thread-active .thread-icon {
          color: var(--accent-ai);
        }

        .thread-text-block {
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .thread-title-lbl {
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--text-primary);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .thread-desc-lbl {
          font-size: 0.75rem;
          color: var(--text-muted);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          margin-top: 1px;
        }

        .thread-active .thread-desc-lbl {
          color: var(--text-secondary);
        }

        .chat-viewport-column {
          display: flex;
          flex-direction: column;
        }

        @media (max-width: 900px) {
          .chat-layout-grid {
            grid-template-columns: 1fr;
          }
          .chat-threads-sidebar {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
