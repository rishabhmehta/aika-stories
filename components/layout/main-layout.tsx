import { cn } from '@/lib/utils';
import React from 'react';

const MainLayout = ({
  className,
  children,
  ...props
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <main className={cn('px-6 py-4', className)} {...props}>
      {children}
    </main>
  );
};

export default MainLayout;
