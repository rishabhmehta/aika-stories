import React from 'react';

import { Input } from './input';
import { cn } from '@/lib/utils';
import { LuSearch } from 'react-icons/lu';

// function debounce<T extends (...args: unknown[]) => void>(
//   func: T,
//   wait: number,
// ): (...args: Parameters<T>) => void {
//   let timeout: ReturnType<typeof setTimeout>;

//   return (...args: Parameters<T>): void => {
//     clearTimeout(timeout);
//     timeout = setTimeout(() => func(...args), wait);
//   };
// }

const withSearchIcon = (
  WrappedComponent: React.ComponentType<React.ComponentProps<'input'>>,
) => {
  const ComponentWithSearchIcon = React.forwardRef<
    HTMLInputElement,
    React.ComponentProps<'input'>
  >(({ className, ...props }, ref) => {
    return (
      <div
        className={cn(
          'ring-primary-400 focus-within:ring-primary-400 bg-accent flex min-w-2xs items-center rounded-full border pl-3 text-sm focus-within:ring-1 focus-within:ring-offset-2',
          className,
        )}
      >
        <LuSearch />
        <WrappedComponent
          {...props}
          ref={ref}
          className="placeholder:text-muted-foreground w-full border-none bg-transparent p-2 text-base focus-within:border-none focus:outline-none focus-visible:ring-0 focus-visible:ring-transparent focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>
    );
  });

  ComponentWithSearchIcon.displayName = `WithSearchIcon(${WrappedComponent.displayName || WrappedComponent.name})`;

  return ComponentWithSearchIcon;
};

const Search = withSearchIcon(Input);

export { Search };
