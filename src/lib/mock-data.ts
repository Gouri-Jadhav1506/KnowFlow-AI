// src/lib/mock-data.ts
import { KnowledgeDocument, User, ActivityItem, Integration, ApiKey, UsageDataPoint } from '../types';

export const mockUsers: User[] = [
  {
    id: 'usr-1',
    name: 'Sarah Connor',
    email: 'sarah.c@knowflow.ai',
    avatarInitials: 'SC',
    avatarColor: '#5f62f1',
    role: 'admin',
    joinedAt: new Date('2026-01-10T09:00:00Z'),
  },
  {
    id: 'usr-2',
    name: 'Alex Mercer',
    email: 'alex.m@knowflow.ai',
    avatarInitials: 'AM',
    avatarColor: '#10b981',
    role: 'editor',
    joinedAt: new Date('2026-02-15T14:30:00Z'),
  },
  {
    id: 'usr-3',
    name: 'Elena Rostova',
    email: 'elena.r@knowflow.ai',
    avatarInitials: 'ER',
    avatarColor: '#a855f7',
    role: 'viewer',
    joinedAt: new Date('2026-03-01T11:20:00Z'),
  }
];

export const mockTags = {
  marketing: { id: 'tag-1', name: 'Marketing', color: '#ec4899' },
  legal: { id: 'tag-2', name: 'Legal & Compliance', color: '#ef4444' },
  engineering: { id: 'tag-3', name: 'Engineering', color: '#3b82f6' },
  hr: { id: 'tag-4', name: 'HR & Onboarding', color: '#10b981' },
  security: { id: 'tag-5', name: 'Security', color: '#f59e0b' },
  finance: { id: 'tag-6', name: 'Finance', color: '#84cc16' }
};

export const mockDocuments: KnowledgeDocument[] = [
  {
    id: 'doc-1',
    title: 'Enterprise Security Policy 2026.pdf',
    description: 'Our core compliance document detailing SOC2 Type II controls, password rotatability policies, device encryption rules, and security response flows.',
    fileType: 'pdf',
    fileSize: 2450000,
    status: 'indexed',
    tags: [mockTags.security, mockTags.legal],
    uploadedBy: mockUsers[0],
    uploadedAt: new Date('2026-06-15T08:30:00Z'),
    indexedAt: new Date('2026-06-15T08:35:00Z'),
    pageCount: 32,
    category: 'Security Compliance',
    excerpt: 'All corporate devices must enforce FileVault or BitLocker disk encryption. Passwords must be a minimum of 16 characters containing characters from at least three character groups...'
  },
  {
    id: 'doc-2',
    title: 'Q2 Product Marketing Strategy.docx',
    description: 'Go-to-market playbook, customer personas, pricing matrix adjustments, and advertising channels list for our upcoming product launches.',
    fileType: 'docx',
    fileSize: 1200000,
    status: 'indexed',
    tags: [mockTags.marketing],
    uploadedBy: mockUsers[1],
    uploadedAt: new Date('2026-06-20T10:15:00Z'),
    indexedAt: new Date('2026-06-20T10:18:00Z'),
    pageCount: 15,
    category: 'Marketing',
    excerpt: 'Our primary persona remains "Enterprise Technical Director". The pricing strategy shifts to seat-based usage with a 14-day free trial on the startup tier...'
  },
  {
    id: 'doc-3',
    title: 'Employee Handbook v4.md',
    description: 'Company values, remote work policies, PTO guidelines, medical benefits summary, and workspace setup stipend details.',
    fileType: 'md',
    fileSize: 45000,
    status: 'indexed',
    tags: [mockTags.hr],
    uploadedBy: mockUsers[0],
    uploadedAt: new Date('2026-06-22T09:00:00Z'),
    indexedAt: new Date('2026-06-22T09:01:00Z'),
    pageCount: 8,
    category: 'Human Resources',
    excerpt: 'We offer an unlimited PTO policy with a recommended minimum of 20 days per year. Every employee receives a $1,000 stipend to design their home office setup...'
  },
  {
    id: 'doc-4',
    title: 'Kubernetes Deployment Guide.txt',
    description: 'Technical runbook for deploying our microservices stack on AWS EKS using Helm, including ingress setup and TLS rotation.',
    fileType: 'txt',
    fileSize: 78000,
    status: 'indexed',
    tags: [mockTags.engineering, mockTags.security],
    uploadedBy: mockUsers[1],
    uploadedAt: new Date('2026-06-24T16:40:00Z'),
    indexedAt: new Date('2026-06-24T16:42:00Z'),
    pageCount: 5,
    category: 'Engineering',
    excerpt: 'To deploy: helm upgrade --install knowflow-stack ./helm -f values-prod.yaml. Ensure that ingress controller points to AWS ALB and that ACM certificates are loaded...'
  },
  {
    id: 'doc-5',
    title: 'Annual General Audit Report.pdf',
    description: 'Audited financial statements for the fiscal year 2025, detailing revenues, expenses, R&D allocation, and tax reports.',
    fileType: 'pdf',
    fileSize: 5600000,
    status: 'indexed',
    tags: [mockTags.finance, mockTags.legal],
    uploadedBy: mockUsers[2],
    uploadedAt: new Date('2026-06-28T11:00:00Z'),
    indexedAt: new Date('2026-06-28T11:05:00Z'),
    pageCount: 54,
    category: 'Finance',
    excerpt: 'Total operational revenue grew by 42% YoY. Research and Development remains our largest investment sector, representing 35% of overall budget allocation...'
  },
  {
    id: 'doc-6',
    title: 'Vendor Risk Assessment - Notion Sync.csv',
    description: 'Vendor evaluation spreadsheet detailing security credentials, SOC reports, data hosting regions, and contract renewal dates.',
    fileType: 'csv',
    fileSize: 340000,
    status: 'processing',
    tags: [mockTags.security],
    uploadedBy: mockUsers[0],
    uploadedAt: new Date('2026-06-30T15:20:00Z'),
    pageCount: 2,
    category: 'Security Compliance',
    excerpt: 'Vendor: Stripe (SOC2 Type II - OK, Hosting: US-East), Vendor: Slack (SOC2 Type II - OK, Hosting: US-West)...'
  }
];

export const mockActivityFeed: ActivityItem[] = [
  {
    id: 'act-1',
    type: 'upload',
    user: mockUsers[0],
    description: 'uploaded Vendor Risk Assessment - Notion Sync.csv',
    timestamp: new Date('2026-06-30T15:20:00Z')
  },
  {
    id: 'act-2',
    type: 'query',
    user: mockUsers[2],
    description: 'asked: "What is our remote work office setup stipend?"',
    timestamp: new Date('2026-06-30T14:45:00Z')
  },
  {
    id: 'act-3',
    type: 'index_complete',
    user: mockUsers[1],
    description: 'completed indexing of Kubernetes Deployment Guide.txt',
    timestamp: new Date('2026-06-24T16:42:00Z')
  },
  {
    id: 'act-4',
    type: 'invite',
    user: mockUsers[0],
    description: 'invited Elena Rostova to the workspace as Viewer',
    timestamp: new Date('2026-06-22T10:10:00Z')
  },
  {
    id: 'act-5',
    type: 'query',
    user: mockUsers[0],
    description: 'asked: "What are the requirements for password complexity?"',
    timestamp: new Date('2026-06-16T11:05:00Z')
  }
];

export const mockUsageData: UsageDataPoint[] = [
  { date: 'Jun 24', queries: 45, uploads: 2 },
  { date: 'Jun 25', queries: 58, uploads: 0 },
  { date: 'Jun 26', queries: 72, uploads: 1 },
  { date: 'Jun 27', queries: 63, uploads: 4 },
  { date: 'Jun 28', queries: 80, uploads: 1 },
  { date: 'Jun 29', queries: 95, uploads: 3 },
  { date: 'Jun 30', queries: 110, uploads: 2 },
];

export const mockIntegrations: Integration[] = [
  {
    id: 'int-1',
    name: 'Google Drive',
    description: 'Sync files, documents, and spreadsheets directly into your AI library.',
    icon: 'HardDrive',
    connected: true,
    category: 'storage',
  },
  {
    id: 'int-2',
    name: 'Notion',
    description: 'Index Notion workspaces, pages, and databases continuously.',
    icon: 'BookOpen',
    connected: true,
    category: 'productivity',
  },
  {
    id: 'int-3',
    name: 'Slack',
    description: 'Query your knowledge base directly via a /knowflow Slack command.',
    icon: 'MessageSquare',
    connected: false,
    category: 'communication',
  },
  {
    id: 'int-4',
    name: 'Confluence',
    description: 'Import pages, documentation, and product spaces into your index.',
    icon: 'FileText',
    connected: false,
    category: 'storage',
  },
  {
    id: 'int-5',
    name: 'S3 Bucket',
    description: 'Connect AWS S3 buckets to automate bulk indexing of archives.',
    icon: 'Database',
    connected: false,
    category: 'storage',
  }
];

export const mockApiKeys: ApiKey[] = [
  {
    id: 'key-1',
    name: 'Production Slack Integration',
    prefix: 'kf_live_...9a8f',
    createdAt: new Date('2026-04-12T10:00:00Z'),
    lastUsed: new Date('2026-06-30T17:15:00Z'),
    permissions: ['Read Documents', 'Query Chat']
  },
  {
    id: 'key-2',
    name: 'Internal Dev Sync',
    prefix: 'kf_live_...3b2d',
    createdAt: new Date('2026-05-20T14:30:00Z'),
    lastUsed: new Date('2026-06-29T11:45:00Z'),
    permissions: ['Read Documents', 'Write Documents']
  }
];
