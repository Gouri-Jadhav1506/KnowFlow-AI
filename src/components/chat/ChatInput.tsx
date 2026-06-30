// src/components/chat/ChatInput.tsx
'use client';

import React, { useState } from 'react';
import { Send, Sparkles, Mic, Paperclip } from 'lucide-react';
import { Button } from '../ui/Button';

export interface ChatInputProps {
  onSendMessage: (text: string) => void;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  disabled
}) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || disabled) return;
    onSendMessage(text.trim());
    setText('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  // Suggestion bubbles
  const quickPrompts = [
    'What are password rules?',
    'Explain the workspace stipend',
    'How to run EKS helm deployment?'
  ];

  return (
    <div className="chat-input-wrapper">
      {/* Quick Prompts Chips */}
      {text === '' && (
        <div className="quick-prompts-row animate-fade-in">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              className="quick-prompt-pill"
              onClick={() => setText(prompt)}
              disabled={disabled}
            >
              <Sparkles size={12} className="quick-prompt-sparkle" />
              <span>{prompt}</span>
            </button>
          ))}
        </div>
      )}

      {/* Input Form Box */}
      <form onSubmit={handleSubmit} className="chat-input-form">
        <div className="chat-form-container">
          {/* Text Area */}
          <textarea
            rows={1}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask AI anything regarding security, handbooks, or deployments..."
            className="chat-textarea"
            disabled={disabled}
          />

          {/* Action Row */}
          <div className="chat-actions-bar">
            <div className="left-icons-group">
              <button 
                type="button" 
                className="action-icon-btn" 
                title="Attach workspace documents stubs"
                onClick={() => alert('File attachments simulated.')}
              >
                <Paperclip size={16} />
              </button>
              <button 
                type="button" 
                className="action-icon-btn" 
                title="Voice query (coming soon)"
                disabled
              >
                <Mic size={16} />
              </button>
            </div>

            <div className="right-send-group">
              <Button 
                type="submit" 
                variant="primary" 
                size="sm" 
                icon={<Send size={14} />} 
                disabled={!text.trim() || disabled}
              >
                Send Message
              </Button>
            </div>
          </div>
        </div>
      </form>

      <style jsx global>{`
        .chat-input-wrapper {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 1.5rem 0.5rem 0.5rem 0.5rem;
        }

        .quick-prompts-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
        }

        .quick-prompt-pill {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-muted);
          border-radius: 9999px;
          color: var(--text-secondary);
          padding: 0.35rem 0.85rem;
          font-size: 0.82rem;
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-fast);
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .quick-prompt-pill:hover {
          border-color: var(--accent-primary);
          background-color: var(--bg-elevated);
          color: var(--text-primary);
        }

        .quick-prompt-sparkle {
          color: var(--accent-ai);
        }

        /* Form styling */
        .chat-input-form {
          width: 100%;
        }

        .chat-form-container {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-muted);
          border-radius: var(--radius-lg);
          padding: 0.75rem 1rem;
          display: flex;
          flex-direction: column;
          gap: 10px;
          box-shadow: var(--shadow-md);
          transition: border-color var(--transition-fast);
        }

        .chat-form-container:focus-within {
          border-color: var(--border-focus);
        }

        .chat-textarea {
          background: none;
          border: none;
          color: var(--text-primary);
          font-family: var(--font-sans);
          font-size: 0.95rem;
          line-height: 1.5;
          resize: none;
          outline: none;
          width: 100%;
          min-height: 24px;
        }

        .chat-textarea::placeholder {
          color: var(--text-muted);
        }

        .chat-actions-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid var(--border-muted);
          padding-top: 8px;
        }

        .left-icons-group {
          display: flex;
          gap: 6px;
        }

        .action-icon-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 6px;
          border-radius: var(--radius-sm);
          transition: all var(--transition-fast);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .action-icon-btn:hover:not(:disabled) {
          background-color: var(--bg-elevated);
          color: var(--text-secondary);
        }

        .action-icon-btn:disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
};
