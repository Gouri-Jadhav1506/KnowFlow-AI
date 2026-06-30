// src/components/chat/ChatWindow.tsx
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, MessageSquareCode, FileText, ExternalLink, HelpCircle } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { MessageBubble } from './MessageBubble';
import { ChatInput } from './ChatInput';
import { streamRagResponse } from '@/lib/mock-ai';
import { Modal } from '../ui/Modal';
import { formatBytes } from '@/lib/utils';

export const ChatWindow: React.FC = () => {
  const { 
    currentChatSessionId, 
    chatMessages, 
    addChatMessage, 
    updateLastChatMessage,
    createNewChatSession,
    documents
  } = useApp();

  const [activeSource, setActiveSource] = useState<any | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const messages = currentChatSessionId ? chatMessages[currentChatSessionId] || [] : [];

  // Scroll to bottom on updates
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (text: string) => {
    let activeSessionId = currentChatSessionId;
    
    // Auto-create chat session if none exists
    if (!activeSessionId) {
      activeSessionId = createNewChatSession(text.substring(0, 30) + '...');
    }

    if (!activeSessionId) return;

    // 1. Append User Message
    const userMsg = {
      id: `msg-usr-${Date.now()}`,
      role: 'user' as const,
      content: text,
      timestamp: new Date()
    };
    addChatMessage(activeSessionId, userMsg);

    // 2. Insert placeholder AI message
    setIsTyping(true);
    const aiPlaceholderId = `msg-ai-placeholder-${Date.now()}`;
    const aiMsgPlaceholder = {
      id: aiPlaceholderId,
      role: 'assistant' as const,
      content: '',
      timestamp: new Date(),
      isStreaming: true
    };
    
    // Timeout to make response feel simulated but responsive
    setTimeout(() => {
      addChatMessage(activeSessionId!, aiMsgPlaceholder);

      // Stream the response chunks in typewriter fashion
      streamRagResponse(
        text,
        (currentText) => {
          updateLastChatMessage(activeSessionId!, currentText, undefined, true);
        },
        (completedMessage) => {
          setIsTyping(false);
          updateLastChatMessage(
            activeSessionId!,
            completedMessage.content,
            completedMessage.sources,
            false
          );
        }
      );
    }, 450);
  };

  return (
    <div className="chat-window-container">
      {/* Top Session header info stubs */}
      <div className="chat-window-header">
        <div className="chat-header-meta">
          <MessageSquareCode size={18} className="chat-header-icon" />
          <span className="chat-header-title">Active AI Conversation</span>
        </div>
        <div className="chat-header-help">
          <HelpCircle size={14} className="header-help-icon" />
          <span className="header-help-text">Queries pull files automatically</span>
        </div>
      </div>

      {/* Messages viewport */}
      <div className="chat-messages-viewport">
        {messages.length === 0 ? (
          <div className="chat-empty-state">
            <div className="sparkle-avatar-huge animate-float-slow animate-pulse-glow">
              <Sparkles size={36} />
            </div>
            <h3 className="chat-empty-title">Ask your Knowledge Base</h3>
            <p className="chat-empty-subtitle">
              Ask questions naturally in plain English (e.g. <i>{"What are our SOC2 requirements?"}</i> or <i>{"How do we deploy on Kubernetes?"}</i>) and see the answers backed by citations.
            </p>
          </div>
        ) : (
          <div className="messages-list-wrapper">
            {messages.map((msg) => (
              <MessageBubble 
                key={msg.id} 
                message={msg} 
                onSelectCitation={(src) => setActiveSource(src)}
              />
            ))}
            {isTyping && messages.length > 0 && messages[messages.length - 1].role === 'user' && (
              <div className="bubble-row bubble-ai">
                <div className="bubble-avatar-wrapper">
                  <div className="ai-avatar-badge animate-pulse-glow">
                    <Sparkles size={14} />
                  </div>
                </div>
                <div className="bubble-content-block">
                  <div className="bubble-text-wrapper">
                    <div className="typing-dots">
                      <span className="typing-dot" />
                      <span className="typing-dot" />
                      <span className="typing-dot" />
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        )}
      </div>

      {/* Input zone */}
      <div className="chat-input-row">
        <ChatInput onSendMessage={handleSendMessage} disabled={isTyping} />
      </div>

      {/* Modal: View Citation details */}
      <Modal
        isOpen={!!activeSource}
        onClose={() => setActiveSource(null)}
        title={activeSource?.documentTitle || 'Reference Citation Details'}
        size="md"
      >
        {activeSource && (
          <div className="citation-details-inner">
            <div className="details-header-card cite-hdr-box">
              <div className="details-type-badge">
                <FileText size={18} className="type-badge-icon" />
                <span className="type-badge-text">{activeSource.fileType.toUpperCase()} reference</span>
              </div>
              <div className="details-meta-block">
                <span className="detail-meta-lbl">Relevance Index</span>
                <span className="detail-meta-val">{activeSource.relevanceScore}% match</span>
              </div>
              {activeSource.pageNumber && (
                <div className="details-meta-block">
                  <span className="detail-meta-lbl">Page citation</span>
                  <span className="detail-meta-val">p. {activeSource.pageNumber}</span>
                </div>
              )}
            </div>

            <div className="citation-body-content">
              <h4 className="details-subheading">Chunk Citation Text</h4>
              <div className="details-excerpt-block cite-text-block">
                <blockquote>&quot;{activeSource.excerpt}&quot;</blockquote>
              </div>
              <p className="citation-modal-guide text-muted">
                This excerpt represents the raw context injected into the RAG model pipeline to guarantee accurate factual attribution.
              </p>
            </div>

            <div className="citation-footer-actions">
              <button 
                className="btn-base btn-secondary btn-sm" 
                onClick={() => setActiveSource(null)}
              >
                Close View
              </button>
            </div>
          </div>
        )}
      </Modal>

      <style jsx global>{`
        .chat-window-container {
          display: flex;
          flex-direction: column;
          height: calc(100vh - 130px);
          background-color: var(--bg-surface);
          border: 1px solid var(--border-muted);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }

        .chat-window-header {
          height: 52px;
          border-bottom: 1px solid var(--border-muted);
          padding: 0 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-shrink: 0;
          background-color: #0c0e14;
        }

        .chat-header-meta {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .chat-header-icon {
          color: var(--accent-ai);
        }

        .chat-header-title {
          font-size: 0.88rem;
          font-weight: 600;
          color: #ffffff;
        }

        .chat-header-help {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--text-muted);
        }

        .header-help-text {
          font-size: 0.78rem;
          font-weight: 500;
        }

        /* Messages viewports */
        .chat-messages-viewport {
          flex: 1;
          overflow-y: auto;
          padding: 2rem;
          background: radial-gradient(circle at center, #0a0b10 0%, #08090d 100%);
        }

        .chat-empty-state {
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 1rem;
          max-width: 500px;
          margin: 0 auto;
        }

        .sparkle-avatar-huge {
          width: 72px;
          height: 72px;
          border-radius: var(--radius-lg);
          background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-ai) 100%);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
          box-shadow: var(--shadow-premium);
        }

        .chat-empty-title {
          font-size: 1.35rem;
          font-weight: 700;
          color: #ffffff;
        }

        .chat-empty-subtitle {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .messages-list-wrapper {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .chat-input-row {
          border-top: 1px solid var(--border-muted);
          background-color: var(--bg-surface);
          flex-shrink: 0;
        }

        /* Citations overlay details modal */
        .cite-hdr-box {
          grid-template-columns: repeat(3, 1fr) !important;
        }

        .citation-body-content {
          margin: 1.25rem 0;
        }

        .cite-text-block {
          font-family: var(--font-sans) !important;
          font-style: italic;
          line-height: 1.6 !important;
          color: var(--text-primary) !important;
        }

        .citation-modal-guide {
          font-size: 0.78rem;
          margin-top: 8px;
          padding-left: 2px;
          color: var(--text-muted);
        }

        .citation-footer-actions {
          display: flex;
          justify-content: flex-end;
          border-top: 1px solid var(--border-muted);
          padding-top: 1rem;
        }
      `}</style>
    </div>
  );
};
