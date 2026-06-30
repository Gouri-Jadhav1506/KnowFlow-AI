// src/components/layout/AppShell.tsx
'use client';

import React, { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();

  // Listen to keyboard shortcut (Ctrl + K or Cmd + K) for semantic search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        router.push('/search');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [router]);

  // Landing page has no sidebar or top header
  const isLanding = pathname === '/';

  return (
    <div className="app-container">
      {!isLanding && <Sidebar />}
      <div className="main-content">
        {!isLanding && <TopBar />}
        <main className={isLanding ? 'landing-wrapper' : 'page-wrapper'}>
          {children}
        </main>
      </div>

      <style jsx global>{`
        .landing-wrapper {
          width: 100%;
          min-height: 100vh;
        }
      `}</style>
    </div>
  );
};
