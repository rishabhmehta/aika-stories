import React from 'react';
import { cn } from '@/lib/utils';

interface FieldGroupProps {
  children: React.ReactNode;
  className?: string;
}

export function FieldGroup({ children, className }: FieldGroupProps) {
  return (
    <div className={cn('flex w-full flex-col gap-2', className)}>
      {children}
    </div>
  );
}
