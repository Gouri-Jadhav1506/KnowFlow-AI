// src/context/AppContext.tsx
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { KnowledgeDocument, ChatMessage, ActivityItem } from '@/types';
import { mockDocuments as initialDocs, mockActivityFeed as initialActivity } from '@/lib/mock-data';

interface AppContextType {
  documents: KnowledgeDocument[];
  addDocument: (doc: KnowledgeDocument) => void;
  updateDocStatus: (id: string, status: KnowledgeDocument['status']) => void;
  activity: ActivityItem[];
  addActivity: (activity: ActivityItem) => void;
  chatSessions: { id: string; title: string; lastMessage: string; timestamp: Date }[];
  currentChatSessionId: string | null;
  setCurrentChatSessionId: (id: string | null) => void;
  chatMessages: Record<string, ChatMessage[]>;
  addChatMessage: (sessionId: string, msg: ChatMessage) => void;
  updateLastChatMessage: (sessionId: string, content: string, sources?: ChatMessage['sources'], isStreaming?: boolean) => void;
  createNewChatSession: (title?: string) => string;
  triggerSearchQuery: string;
  setTriggerSearchQuery: (q: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [documents, setDocuments] = useState<KnowledgeDocument[]>([]);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [chatSessions, setChatSessions] = useState<{ id: string; title: string; lastMessage: string; timestamp: Date }[]>([]);
  const [chatMessages, setChatMessages] = useState<Record<string, ChatMessage[]>>({});
  const [currentChatSessionId, setCurrentChatSessionId] = useState<string | null>(null);
  const [triggerSearchQuery, setTriggerSearchQuery] = useState('');

  // Initial load
  useEffect(() => {
    setDocuments(initialDocs);
    setActivity(initialActivity);

    // Initial default chat session
    const defaultSessionId = 'chat-default';
    setChatSessions([
      {
        id: defaultSessionId,
        title: 'Security Compliance Guidelines',
        lastMessage: 'All corporate devices must enforce file encryption.',
        timestamp: new Date('2026-06-30T17:10:00Z')
      },
      {
        id: 'chat-2',
        title: 'Kubernetes EKS Helm Deployment',
        lastMessage: 'Verify AWS ALB controller ingress configuration.',
        timestamp: new Date('2026-06-29T15:20:00Z')
      }
    ]);

    setChatMessages({
      [defaultSessionId]: [
        {
          id: 'msg-1',
          role: 'user',
          content: 'What are the password complexity rules?',
          timestamp: new Date('2026-06-30T17:08:00Z')
        },
        {
          id: 'msg-2',
          role: 'assistant',
          content: 'According to our Enterprise Security Policy 2026, passwords must be a minimum of 16 characters containing characters from at least three character groups (uppercase, lowercase, numbers, special characters).',
          timestamp: new Date('2026-06-30T17:09:00Z'),
          sources: [
            {
              id: 'src-doc-1-1',
              documentId: 'doc-1',
              documentTitle: 'Enterprise Security Policy 2026.pdf',
              excerpt: 'Passwords must be a minimum of 16 characters containing characters from at least three character groups...',
              pageNumber: 12,
              relevanceScore: 98,
              fileType: 'pdf'
            }
          ]
        }
      ],
      'chat-2': [
        {
          id: 'msg-c2-1',
          role: 'user',
          content: 'How do we run the helm deployment command?',
          timestamp: new Date('2026-06-29T15:18:00Z')
        },
        {
          id: 'msg-c2-2',
          role: 'assistant',
          content: 'Run the command: helm upgrade --install knowflow-stack ./helm -f values-prod.yaml. Ensure that ingress controller points to AWS ALB and that ACM certificates are loaded.',
          timestamp: new Date('2026-06-29T15:20:00Z'),
          sources: [
            {
              id: 'src-doc-4-1',
              documentId: 'doc-4',
              documentTitle: 'Kubernetes Deployment Guide.txt',
              excerpt: 'To deploy: helm upgrade --install knowflow-stack ./helm -f values-prod.yaml. Ensure that ingress controller points to AWS ALB...',
              pageNumber: 1,
              relevanceScore: 95,
              fileType: 'txt'
            }
          ]
        }
      ]
    });

    setCurrentChatSessionId(defaultSessionId);
  }, []);

  const addDocument = (doc: KnowledgeDocument) => {
    setDocuments((prev) => [doc, ...prev]);
  };

  const updateDocStatus = (id: string, status: KnowledgeDocument['status']) => {
    setDocuments((prev) =>
      prev.map((doc) => {
        if (doc.id === id) {
          const updatedDoc = { ...doc, status };
          if (status === 'indexed') {
            updatedDoc.indexedAt = new Date();
          }
          return updatedDoc;
        }
        return doc;
      })
    );
  };

  const addActivity = (act: ActivityItem) => {
    setActivity((prev) => [act, ...prev]);
  };

  const createNewChatSession = (title = 'New Conversation') => {
    const newId = `chat-session-${Date.now()}`;
    setChatSessions((prev) => [
      {
        id: newId,
        title,
        lastMessage: 'Start a new conversation...',
        timestamp: new Date()
      },
      ...prev
    ]);
    setChatMessages((prev) => ({
      ...prev,
      [newId]: []
    }));
    setCurrentChatSessionId(newId);
    return newId;
  };

  const addChatMessage = (sessionId: string, msg: ChatMessage) => {
    setChatMessages((prev) => {
      const msgs = prev[sessionId] || [];
      return {
        ...prev,
        [sessionId]: [...msgs, msg]
      };
    });

    // Update last message in session info
    setChatSessions((prev) =>
      prev.map((session) => {
        if (session.id === sessionId) {
          return {
            ...session,
            lastMessage: msg.content.substring(0, 60) + (msg.content.length > 60 ? '...' : ''),
            timestamp: new Date()
          };
        }
        return session;
      }).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    );
  };

  const updateLastChatMessage = (
    sessionId: string,
    content: string,
    sources?: ChatMessage['sources'],
    isStreaming?: boolean
  ) => {
    setChatMessages((prev) => {
      const msgs = prev[sessionId] || [];
      if (msgs.length === 0) return prev;
      const copy = [...msgs];
      const lastIndex = copy.length - 1;
      copy[lastIndex] = {
        ...copy[lastIndex],
        content,
        sources,
        isStreaming,
        timestamp: new Date()
      };
      return {
        ...prev,
        [sessionId]: copy
      };
    });

    // Update session description
    setChatSessions((prev) =>
      prev.map((session) => {
        if (session.id === sessionId) {
          return {
            ...session,
            lastMessage: content.substring(0, 60) + (content.length > 60 ? '...' : ''),
            timestamp: new Date()
          };
        }
        return session;
      })
    );
  };

  return (
    <AppContext.Provider
      value={{
        documents,
        addDocument,
        updateDocStatus,
        activity,
        addActivity,
        chatSessions,
        currentChatSessionId,
        setCurrentChatSessionId,
        chatMessages,
        addChatMessage,
        updateLastChatMessage,
        createNewChatSession,
        triggerSearchQuery,
        setTriggerSearchQuery
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
