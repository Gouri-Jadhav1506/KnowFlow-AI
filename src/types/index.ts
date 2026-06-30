// KnowFlow AI — Shared TypeScript Types

export type FileType = 'pdf' | 'docx' | 'txt' | 'md' | 'csv' | 'pptx';
export type DocumentStatus = 'indexed' | 'processing' | 'failed' | 'pending';
export type UserRole = 'admin' | 'editor' | 'viewer';

export interface Tag {
  id: string;
  name: string;
  color: string;
}

export interface KnowledgeDocument {
  id: string;
  title: string;
  description: string;
  fileType: FileType;
  fileSize: number; // bytes
  status: DocumentStatus;
  tags: Tag[];
  uploadedBy: User;
  uploadedAt: Date;
  indexedAt?: Date;
  pageCount?: number;
  category: string;
  excerpt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarInitials: string;
  avatarColor: string;
  role: UserRole;
  joinedAt: Date;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  sources?: DocumentSource[];
  isStreaming?: boolean;
  feedback?: 'positive' | 'negative' | null;
}

export interface DocumentSource {
  id: string;
  documentId: string;
  documentTitle: string;
  excerpt: string;
  pageNumber?: number;
  relevanceScore: number;
  fileType: FileType;
}

export interface Conversation {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
  messageCount: number;
}

export interface SearchResult {
  id: string;
  documentId: string;
  documentTitle: string;
  fileType: FileType;
  excerpt: string;
  highlightedExcerpt: string;
  relevanceScore: number;
  category: string;
  uploadedAt: Date;
  pageNumber?: number;
  tags: Tag[];
}

export interface DashboardStats {
  documentsIndexed: number;
  queriesAnswered: number;
  teamMembers: number;
  storageUsedGB: number;
  storageMaxGB: number;
  documentsThisWeek: number;
  queriesThisWeek: number;
}

export interface ActivityItem {
  id: string;
  type: 'upload' | 'query' | 'invite' | 'index_complete' | 'search';
  user: User;
  description: string;
  timestamp: Date;
  metadata?: Record<string, string>;
}

export interface UsageDataPoint {
  date: string;
  queries: number;
  uploads: number;
}

export interface Integration {
  id: string;
  name: string;
  description: string;
  icon: string;
  connected: boolean;
  category: 'storage' | 'communication' | 'productivity';
}

export interface ApiKey {
  id: string;
  name: string;
  prefix: string;
  createdAt: Date;
  lastUsed?: Date;
  permissions: string[];
}
