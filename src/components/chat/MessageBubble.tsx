// src/components/chat/MessageBubble.tsx
'use client';

import React from 'react';
import { Sparkles, User, ThumbsUp, ThumbsDown, Copy } from 'lucide-react';
import { ChatMessage } from '@/types';
import { classNames } from '@/lib/utils';
import { SourceCitation } from './SourceCitation';

export interface MessageBubbleProps {
  message: ChatMessage;
  onSelectCitation: (citation: any) => void;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  onSelectCitation
}) => {
  const isAi = message.role === 'assistant';

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    alert('Message text copied to clipboard!');
  };

  return (
    <div className={classNames('bubble-row', isAi ? 'bubble-ai' : 'bubble-user')}>
      {/* Avatar Container */}
      <div className="bubble-avatar-wrapper">
        {isAi ? (
          <div className="ai-avatar-badge animate-pulse-glow">
            <Sparkles size={14} />
          </div>
        ) : (
          <div className="user-avatar-badge">
            <User size={14} />
          </div>
        )}
      </div>

      {/* Message Bubble Box */}
      <div className="bubble-content-block">
        <div className="bubble-text-wrapper">
          <p className="bubble-sender-name">{isAi ? 'KnowFlow AI Agent' : 'You'}</p>
          <div className="bubble-message-text">
            {message.isStreaming && message.content === '' ? (
              <div className="typing-dots">
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
            ) : (
              // Basic styling helper stubs since we have raw strings / mock markdown
              <div className="markdown-stubs-body">
                {message.content.split('\n').map((para, pIdx) => {
                  if (para.trim().startsWith('- ') || para.trim().startsWith('* ')) {
                    return <li key={pIdx} className="md-li">{para.replace(/^[-*]\s+/, '')}</li>;
                  }
                  if (para.trim().match(/^\d+\./)) {
                    return <li key={pIdx} className="md-ol-li">{para.replace(/^\d+\.\s+/, '')}</li>;
                  }
                  return <p key={pIdx} className="md-p">{para}</p>;
                })}
              </div>
            )}
          </div>
        </div>

        {/* Source citations inline row */}
        {isAi && message.sources && message.sources.length > 0 && (
          <div className="message-citations-row">
            <span className="citation-lbl">Sources Cited:</span>
            <div className="citation-chips">
              {message.sources.map((src) => (
                <SourceCitation 
                  key={src.id} 
                  source={src} 
                  onClick={() => onSelectCitation(src)} 
                />
              ))}
            </div>
          </div>
        )}

        {/* Action icons bar */}
        {isAi && !message.isStreaming && (
          <div className="bubble-actions-row">
            <button className="bubble-action-btn" onClick={handleCopy} title="Copy to clipboard">
              <Copy size={12} />
            </button>
            <button className="bubble-action-btn" title="Thumbs up helpful answer">
              <ThumbsUp size={12} />
            </button>
            <button className="bubble-action-btn" title="Thumbs down unhelpful answer">
              <ThumbsDown size={12} />
            </button>
          </div>
        )}
      </div>

      <style jsx global>{`
        .bubble-row {
          display: flex;
          gap: 1.25rem;
          margin-bottom: 2rem;
          max-width: 80%;
          animation: slideUp var(--transition-normal);
        }

        .bubble-user {
          margin-left: auto;
          flex-direction: row-reverse;
        }

        .bubble-ai {
          margin-right: auto;
        }

        .bubble-avatar-wrapper {
          flex-shrink: 0;
          margin-top: 4px;
        }

        .ai-avatar-badge {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-sm);
          background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-ai) 100%);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 10px var(--accent-primary-glow);
        }

        .user-avatar-badge {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background-color: var(--bg-elevated);
          border: 1px solid var(--border-muted);
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .bubble-content-block {
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex: 1;
        }

        .bubble-text-wrapper {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-muted);
          border-radius: var(--radius-lg);
          padding: 1rem 1.25rem;
          box-shadow: var(--shadow-sm);
        }

        .bubble-user .bubble-text-wrapper {
          background-color: var(--accent-primary-glow);
          border-color: rgba(95, 98, 241, 0.3);
        }

        .bubble-sender-name {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
          margin-bottom: 6px;
        }

        .bubble-message-text {
          font-size: 0.92rem;
          color: var(--text-primary);
          line-height: 1.55;
        }

        /* Basic Markdown rendering inside stubs */
        .markdown-stubs-body {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .md-p {
          word-break: break-word;
        }

        .md-li {
          list-style: disc;
          margin-left: 1.25rem;
        }

        .md-ol-li {
          list-style: decimal;
          margin-left: 1.25rem;
        }

        /* Citation lists row */
        .message-citations-row {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-top: 4px;
        }

        .citation-lbl {
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--text-muted);
          letter-spacing: 0.05em;
        }

        .citation-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        /* Message Actions */
        .bubble-actions-row {
          display: flex;
          gap: 8px;
          opacity: 0;
          transition: opacity var(--transition-fast);
          margin-top: 2px;
          margin-left: 4px;
        }

        .bubble-row:hover .bubble-actions-row {
          opacity: 1;
        }

        .bubble-action-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 4px;
          border-radius: var(--radius-sm);
          transition: all var(--transition-fast);
          display: flex;
          align-items: center;
        }

        .bubble-action-btn:hover {
          background-color: var(--bg-elevated);
          color: var(--text-primary);
        }

        @media (max-width: 768px) {
          .bubble-row {
            max-width: 95%;
          }
        }
      `}</style>
    </div>
  );
};
