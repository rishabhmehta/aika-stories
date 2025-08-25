import React from 'react';
import { twMerge } from 'tailwind-merge';

interface StackProps {
  children: React.ReactNode;
  size?: 'big' | 'small';
  className?: string;
}

const stackSize = {
  small: 'gap-4',
  big: 'gap-6',
};

const Stack: React.FC<StackProps> = ({
  children,
  size = 'small',
  className,
}) => {
  return (
    <div className={twMerge('flex flex-col', stackSize[size], className)}>
      {children}
    </div>
  );
};

export default Stack;
