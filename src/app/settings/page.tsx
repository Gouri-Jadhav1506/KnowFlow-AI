// src/app/settings/page.tsx
'use client';

import React, { useState } from 'react';
import { 
  Users, 
  Network, 
  Key, 
  ShieldCheck, 
  Plus, 
  Settings, 
  Check, 
  Globe, 
  Smartphone,
  HardDrive,
  BookOpen,
  MessageSquare,
  FileText,
  Database
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { mockApiKeys, mockIntegrations, mockUsers } from '@/lib/mock-data';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'integrations' | 'keys'>('profile');
  const [apiKeys, setApiKeys] = useState(mockApiKeys);
  const [integrations, setIntegrations] = useState(mockIntegrations);
  
  // Stubs for creating API key
  const handleCreateKey = () => {
    const keyName = prompt('Enter a label for this API key:');
    if (!keyName) return;

    const newKey = {
      id: `key-${Date.now()}`,
      name: keyName,
      prefix: `kf_live_...${Math.floor(Math.random() * 9000 + 1000)}`,
      createdAt: new Date(),
      permissions: ['Read Documents']
    };

    setApiKeys((prev) => [newKey, ...prev]);
    alert('API key generated successfully!');
  };

  const handleToggleIntegration = (id: string) => {
    setIntegrations((prev) => 
      prev.map(item => {
        if (item.id === id) {
          const connected = !item.connected;
          alert(`${item.name} sync stubs ${connected ? 'established' : 'disconnected'} successfully.`);
          return { ...item, connected };
        }
        return item;
      })
    );
  };

  const getIntegrationIcon = (iconName: string) => {
    switch (iconName) {
      case 'HardDrive': return <HardDrive size={20} />;
      case 'BookOpen': return <BookOpen size={20} />;
      case 'MessageSquare': return <MessageSquare size={20} />;
      case 'FileText': return <FileText size={20} />;
      case 'Database': return <Database size={20} />;
      default: return <Settings size={20} />;
    }
  };

  return (
    <div className="settings-page-container">
      {/* Title */}
      <div className="settings-header-block">
        <h1 className="settings-page-title">Workspace Settings</h1>
        <p className="settings-page-desc">Manage authentication credentials, continuous syncing, and workspace configurations</p>
      </div>

      {/* Grid containing Left Navigation Tabs and Right Settings cards */}
      <div className="settings-layout-grid">
        {/* Left column navigation */}
        <aside className="settings-nav-sidebar">
          <button 
            onClick={() => setActiveTab('profile')}
            className={`settings-tab-btn ${activeTab === 'profile' ? 'tab-btn-active' : ''}`}
          >
            <Users size={16} />
            <span>Profile & Team</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('integrations')}
            className={`settings-tab-btn ${activeTab === 'integrations' ? 'tab-btn-active' : ''}`}
          >
            <Network size={16} />
            <span>Connected Syncs</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('keys')}
            className={`settings-tab-btn ${activeTab === 'keys' ? 'tab-btn-active' : ''}`}
          >
            <Key size={16} />
            <span>API Access Keys</span>
          </button>
        </aside>

        {/* Right column view panels */}
        <div className="settings-panel-content animate-fade-in">
          {/* 1. Profile & Team panel */}
          {activeTab === 'profile' && (
            <div className="settings-card-group">
              {/* Profile Card */}
              <div className="card settings-pane-card">
                <h3 className="settings-pane-title">Workspace Administrators</h3>
                <p className="settings-pane-desc">Manage workspace access parameters and view team member roles.</p>
                
                <div className="team-members-list">
                  {mockUsers.map((user) => (
                    <div key={user.id} className="team-user-row">
                      <div className="team-user-avatar" style={{ backgroundColor: user.avatarColor }}>
                        {user.avatarInitials}
                      </div>
                      <div className="team-user-meta">
                        <span className="team-user-name">{user.name}</span>
                        <span className="team-user-email">{user.email}</span>
                      </div>
                      <Badge variant={user.role === 'admin' ? 'primary' : 'secondary'} className="team-user-role-badge">
                        {user.role.toUpperCase()}
                      </Badge>
                    </div>
                  ))}
                </div>

                <div className="settings-actions-footer">
                  <Button variant="outline" size="sm" onClick={() => alert('Invite member overlay simulated.')}>
                    Invite Collaborator
                  </Button>
                </div>
              </div>

              {/* Workspace security stubs info */}
              <div className="card settings-pane-card">
                <h3 className="settings-pane-title">Compliance & Auditing stubs</h3>
                <p className="settings-pane-desc">KnowFlow AI is fully aligned with modern enterprise compliance guidelines.</p>
                <div className="compliance-row">
                  <div className="compliance-item">
                    <ShieldCheck size={20} className="compliance-check-icon" />
                    <div className="compliance-meta">
                      <span className="compliance-lbl">SOC2 Type II Compliant</span>
                      <span className="compliance-val">All ingestion pipelines and document repositories are encrypted end-to-end.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. Connected Syncs integrations */}
          {activeTab === 'integrations' && (
            <div className="settings-card-group">
              <div className="card settings-pane-card">
                <h3 className="settings-pane-title">Cloud Storage Connections</h3>
                <p className="settings-pane-desc">Synchronize markdown articles and PDFs directly from external platforms. The vectors index updates dynamically on changes.</p>

                <div className="integrations-list-row">
                  {integrations.map((item) => (
                    <div key={item.id} className="integration-item-card">
                      <div className="integration-hdr-row">
                        <div className="integration-avatar-box">
                          {getIntegrationIcon(item.icon)}
                        </div>
                        <Badge variant={item.connected ? 'success' : 'outline'}>
                          {item.connected ? 'Connected' : 'Offline'}
                        </Badge>
                      </div>
                      <h4 className="integration-name-lbl">{item.name}</h4>
                      <p className="integration-desc-lbl">{item.description}</p>
                      
                      <div className="integration-actions">
                        <Button 
                          variant={item.connected ? 'outline' : 'primary'}
                          size="sm"
                          onClick={() => handleToggleIntegration(item.id)}
                          className="integration-action-btn"
                        >
                          {item.connected ? 'Disconnect' : 'Connect Ingestion'}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 3. API Access Keys panel */}
          {activeTab === 'keys' && (
            <div className="settings-card-group">
              <div className="card settings-pane-card">
                <div className="key-header-row">
                  <div>
                    <h3 className="settings-pane-title">API Access Keys</h3>
                    <p className="settings-pane-desc">Access keys give external CLI runbooks capabilities to push document files directly into the vectors index.</p>
                  </div>
                  <Button 
                    variant="primary" 
                    size="sm" 
                    icon={<Plus size={14} />} 
                    onClick={handleCreateKey}
                  >
                    Generate Key
                  </Button>
                </div>

                <div className="api-keys-table-container">
                  {apiKeys.length === 0 ? (
                    <div className="empty-keys-box">
                      <span>No active API credentials found</span>
                    </div>
                  ) : (
                    <table className="api-keys-table">
                      <thead>
                        <tr>
                          <th>Label</th>
                          <th>Access Key prefix</th>
                          <th>Created On</th>
                          <th>Scopes</th>
                        </tr>
                      </thead>
                      <tbody>
                        {apiKeys.map((key) => (
                          <tr key={key.id}>
                            <td className="key-table-name">{key.name}</td>
                            <td className="key-table-prefix"><code>{key.prefix}</code></td>
                            <td className="key-table-date">{key.createdAt ? new Date(key.createdAt).toLocaleDateString() : 'Today'}</td>
                            <td className="key-table-scopes">
                              <div className="scopes-row">
                                {key.permissions.map((p, pIdx) => (
                                  <Badge key={pIdx} variant="outline" className="scope-pill">{p}</Badge>
                                ))}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx global>{`
        .settings-page-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .settings-header-block {
          margin-bottom: 0.5rem;
        }

        .settings-page-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #ffffff;
        }

        .settings-page-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        /* Layout grids */
        .settings-layout-grid {
          display: grid;
          grid-template-columns: 220px 1fr;
          gap: 2rem;
          align-items: start;
        }

        .settings-nav-sidebar {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .settings-tab-btn {
          width: 100%;
          background: none;
          border: none;
          color: var(--text-secondary);
          padding: 0.65rem 1rem;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          transition: all var(--transition-fast);
          font-size: 0.9rem;
          font-weight: 500;
          text-align: left;
        }

        .settings-tab-btn:hover {
          background-color: var(--bg-surface);
          color: var(--text-primary);
        }

        .tab-btn-active {
          background-color: var(--bg-surface) !important;
          border: 1px solid var(--border-muted);
          color: #ffffff !important;
          font-weight: 600;
        }

        .settings-panel-content {
          flex: 1;
        }

        .settings-card-group {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .settings-pane-card {
          padding: 2rem;
        }

        .settings-pane-title {
          font-size: 1.1rem;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 4px;
        }

        .settings-pane-desc {
          font-size: 0.88rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          line-height: 1.5;
        }

        /* 1. Team stubs */
        .team-members-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 1.5rem;
        }

        .team-user-row {
          display: flex;
          align-items: center;
          gap: 12px;
          border-bottom: 1px solid var(--border-muted);
          padding-bottom: 12px;
        }

        .team-user-row:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .team-user-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.78rem;
          font-weight: 700;
          color: #ffffff;
        }

        .team-user-meta {
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .team-user-name {
          font-size: 0.88rem;
          font-weight: 600;
          color: #ffffff;
        }

        .team-user-email {
          font-size: 0.78rem;
          color: var(--text-muted);
        }

        .team-user-role-badge {
          font-size: 0.7rem !important;
        }

        .settings-actions-footer {
          border-top: 1px solid var(--border-muted);
          padding-top: 1.25rem;
          display: flex;
          justify-content: flex-start;
        }

        /* Compliance info details */
        .compliance-row {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .compliance-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .compliance-check-icon {
          color: var(--accent-success);
          margin-top: 2px;
        }

        .compliance-meta {
          display: flex;
          flex-direction: column;
        }

        .compliance-lbl {
          font-size: 0.88rem;
          font-weight: 600;
          color: #ffffff;
        }

        .compliance-val {
          font-size: 0.82rem;
          color: var(--text-secondary);
        }

        /* 2. Integrations display */
        .integrations-list-row {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 1.25rem;
        }

        .integration-item-card {
          background-color: var(--bg-elevated);
          border: 1px solid var(--border-muted);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          min-height: 200px;
        }

        .integration-hdr-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .integration-avatar-box {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-sm);
          background-color: var(--bg-surface);
          border: 1px solid var(--border-muted);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .integration-name-lbl {
          font-size: 0.95rem;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 6px;
        }

        .integration-desc-lbl {
          font-size: 0.82rem;
          color: var(--text-secondary);
          line-height: 1.4;
          margin-bottom: 1.5rem;
          flex: 1;
        }

        .integration-actions {
          margin-top: auto;
        }

        .integration-action-btn {
          width: 100%;
        }

        /* 3. API table */
        .key-header-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .api-keys-table-container {
          overflow-x: auto;
          border: 1px solid var(--border-muted);
          border-radius: var(--radius-md);
        }

        .api-keys-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .api-keys-table th {
          background-color: var(--bg-elevated);
          color: var(--text-secondary);
          font-size: 0.78rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 0.75rem 1rem;
          border-bottom: 1px solid var(--border-muted);
        }

        .api-keys-table td {
          padding: 0.88rem 1rem;
          border-bottom: 1px solid var(--border-muted);
          font-size: 0.88rem;
        }

        .api-keys-table tr:last-child td {
          border-bottom: none;
        }

        .key-table-name {
          color: #ffffff;
          font-weight: 600;
        }

        .key-table-prefix code {
          background-color: var(--bg-elevated);
          padding: 2px 6px;
          border-radius: var(--radius-sm);
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--accent-ai);
        }

        .key-table-date {
          color: var(--text-muted);
        }

        .scopes-row {
          display: flex;
          gap: 6px;
        }

        .scope-pill {
          font-size: 0.7rem !important;
        }

        .empty-keys-box {
          text-align: center;
          padding: 2rem;
          color: var(--text-muted);
          font-size: 0.88rem;
        }

        @media (max-width: 768px) {
          .settings-layout-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
