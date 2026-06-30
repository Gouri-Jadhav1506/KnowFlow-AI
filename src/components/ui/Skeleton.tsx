// src/components/ui/Skeleton.tsx
import React from 'react';
import { classNames } from '@/lib/utils';

export interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'rect' | 'circle';
  width?: string | number;
  height?: string | number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className,
  variant = 'rect',
  width,
  height
}) => {
  const styles: React.CSSProperties = {
    width: width,
    height: height,
  };

  return (
    <div 
      className={classNames(
        'skeleton-base',
        'animate-shimmer',
        `skeleton-${variant}`,
        className
      )}
      style={styles}
    >
      <style jsx global>{`
        .skeleton-base {
          background-color: var(--bg-elevated);
          border-radius: var(--radius-sm);
        }

        .skeleton-text {
          height: 14px;
          margin-bottom: 8px;
          border-radius: 4px;
        }

        .skeleton-rect {
          border-radius: var(--radius-md);
        }

        .skeleton-circle {
          border-radius: 50%;
        }
      `}</style>
    </div>
  );
};
