'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
  ({ className, type, ...props }, ref) => {
    const [isFilled, setIsFilled] = React.useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setIsFilled(e.target.value.length > 0);
      props.onChange?.(e);
    };

    return (
      <input
        type={type}
        data-slot="input"
        ref={ref}
        onChange={handleChange}
        data-filled={isFilled}
        className={cn(
          // Base styles
          'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-all duration-100 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium md:text-sm',
          // Empty state
          'border-gray-200',
          // Focus state - removed outline-none and updated focus styles
          'focus:border-transparent focus:outline-2 focus:outline-offset-0 focus:outline-black',
          // Filled state
          'data-[filled=true]:border-gray-300',
          // Disabled state
          'disabled:cursor-not-allowed disabled:border-gray-200 disabled:bg-gray-50 disabled:opacity-50',
          className,
        )}
        {...props}
      />
    );
  },
);
Input.displayName = 'Input';

export { Input };
