import React from 'react';
import { cn } from '@/lib/utils';

interface GridProps {
  children: React.ReactNode;
  className?: string;
}

export function GridTwoCols({ children, className }: GridProps) {
  return (
    <div className={cn('grid grid-cols-2 gap-4', className)}>{children}</div>
  );
}
