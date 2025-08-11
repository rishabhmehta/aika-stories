import { ReactNode } from 'react';
import { SidebarTrigger } from '../ui/sidebar/sidebar';
import { Separator } from '../ui/separator';

interface TopBarProps {
  children: ReactNode;
}

const TopBar = ({ children }: TopBarProps) => {
  return (
    <header className="shadow-accent flex h-16 shrink-0 items-center gap-2 shadow-md transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
      <div className="flex w-full items-center gap-2 px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mr-2 data-[orientation=vertical]:h-4"
        />
        {children}
      </div>
    </header>
  );
};

export default TopBar;
