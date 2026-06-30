// src/components/knowledge/UploadZone.tsx
'use client';

import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { KnowledgeDocument, FileType } from '@/types';
import { ProgressBar } from '../ui/ProgressBar';

export const UploadZone: React.FC = () => {
  const { addDocument, updateDocStatus, addActivity } = useApp();
  const [uploadingFiles, setUploadingFiles] = useState<{ name: string; progress: number; id: string }[]>([]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    acceptedFiles.forEach((file) => {
      const fileId = `doc-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      const extension = file.name.split('.').pop()?.toLowerCase() as FileType || 'txt';
      
      const newDoc: KnowledgeDocument = {
        id: fileId,
        title: file.name,
        description: `Uploaded corporate document containing workspace configuration files. Size: ${(file.size / 1024).toFixed(1)} KB.`,
        fileType: extension,
        fileSize: file.size,
        status: 'pending',
        tags: [
          { id: 'tag-temp-1', name: 'Uploaded', color: '#5f62f1' }
        ],
        uploadedBy: {
          id: 'usr-1',
          name: 'Sarah Connor',
          email: 'sarah.c@knowflow.ai',
          avatarInitials: 'SC',
          avatarColor: '#5f62f1',
          role: 'admin',
          joinedAt: new Date()
        },
        uploadedAt: new Date(),
        category: 'Ingested Logs',
        excerpt: `This file contains corporate guidelines regarding ${file.name.replace(/\.[^/.]+$/, '')}. Ingested and indexed via KnowFlow Dropzone stubs...`
      };

      // Add to context with pending status
      addDocument(newDoc);
      addActivity({
        id: `act-${Date.now()}`,
        type: 'upload',
        user: newDoc.uploadedBy,
        description: `uploaded ${file.name}`,
        timestamp: new Date()
      });

      // Add to local uploading files stubs list
      setUploadingFiles((prev) => [...prev, { name: file.name, progress: 0, id: fileId }]);

      // Simulate Upload and Indexing Progress
      let currentProgress = 0;
      const interval = setInterval(() => {
        currentProgress += Math.floor(Math.random() * 15) + 5;
        if (currentProgress >= 100) {
          currentProgress = 100;
          clearInterval(interval);
          
          // Complete upload progress
          setTimeout(() => {
            setUploadingFiles((prev) => prev.filter((f) => f.id !== fileId));
            updateDocStatus(fileId, 'indexed');
            addActivity({
              id: `act-idx-${Date.now()}`,
              type: 'index_complete',
              user: newDoc.uploadedBy,
              description: `completed indexing of ${file.name}`,
              timestamp: new Date()
            });
          }, 600);
        }

        // Update progress bar
        setUploadingFiles((prev) =>
          prev.map((f) => {
            if (f.id === fileId) {
              return { ...f, progress: currentProgress };
            }
            return f;
          })
        );
        updateDocStatus(fileId, currentProgress > 60 ? 'processing' : 'pending');
      }, 300);
    });
  }, [addDocument, updateDocStatus, addActivity]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt'],
      'text/markdown': ['.md'],
      'text/csv': ['.csv']
    }
  });

  return (
    <div className="upload-zone-wrapper">
      <div 
        {...getRootProps()} 
        className={`dropzone-container ${isDragActive ? 'dropzone-active' : ''}`}
      >
        <input {...getInputProps()} />
        <div className="dropzone-inner">
          <div className="dropzone-icon-bg">
            <UploadCloud size={24} className="dropzone-icon" />
          </div>
          <p className="dropzone-heading">
            {isDragActive ? 'Drop documents here...' : 'Drag & drop documents, or click to browse'}
          </p>
          <p className="dropzone-sub">
            Supports PDF, DOCX, TXT, MD, CSV (Up to 10MB)
          </p>
        </div>
      </div>

      {/* Progress stubs dashboard list */}
      {uploadingFiles.length > 0 && (
        <div className="uploading-progress-list animate-slide-up">
          <h4 className="progress-list-heading">Ingesting and Indexing Files</h4>
          <div className="progress-items-container">
            {uploadingFiles.map((file) => (
              <div key={file.id} className="progress-item-box">
                <div className="progress-item-meta">
                  <div className="progress-file-info">
                    <FileText size={16} className="progress-file-icon" />
                    <span className="progress-file-name">{file.name}</span>
                  </div>
                  <span className="progress-file-percent">{file.progress}%</span>
                </div>
                <ProgressBar value={file.progress} variant="ai" />
              </div>
            ))}
          </div>
        </div>
      )}

      <style jsx global>{`
        .upload-zone-wrapper {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .dropzone-container {
          background-color: var(--bg-surface);
          border: 2px dashed var(--border-muted);
          border-radius: var(--radius-lg);
          padding: 3rem 2rem;
          text-align: center;
          cursor: pointer;
          transition: all var(--transition-normal);
          outline: none;
        }

        .dropzone-container:hover {
          border-color: var(--accent-primary);
          background-color: var(--bg-elevated);
        }

        .dropzone-active {
          border-color: var(--accent-ai);
          background-color: var(--accent-primary-glow);
        }

        .dropzone-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
        }

        .dropzone-icon-bg {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background-color: var(--bg-elevated);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-muted);
          transition: transform var(--transition-normal);
        }

        .dropzone-container:hover .dropzone-icon-bg {
          transform: scale(1.05);
          border-color: var(--border-active);
        }

        .dropzone-icon {
          color: var(--text-secondary);
        }

        .dropzone-heading {
          font-size: 0.95rem;
          font-weight: 600;
          color: #ffffff;
        }

        .dropzone-sub {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        /* Progress lists */
        .uploading-progress-list {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-muted);
          border-radius: var(--radius-lg);
          padding: 1.25rem 1.5rem;
        }

        .progress-list-heading {
          font-size: 0.88rem;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 1rem;
        }

        .progress-items-container {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .progress-item-box {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .progress-item-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .progress-file-info {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .progress-file-icon {
          color: var(--accent-primary);
        }

        .progress-file-name {
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-primary);
          max-width: 300px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .progress-file-percent {
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--accent-ai);
        }
      `}</style>
    </div>
  );
};
