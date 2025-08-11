import { BsThreeDotsVertical, BsThreeDots } from 'react-icons/bs';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';

interface MenuItem {
  id: number;
  label: string | React.ReactNode;
  onClick: () => void;
}

interface ActionMenuProps {
  items: MenuItem[];
  alignment?: 'vertical' | 'horizontal';
}

const ActionMenu: React.FC<ActionMenuProps> = ({
  items,
  alignment = 'horizontal',
}) => {
  return (
    <div className="group relative flex justify-center">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div>
            {alignment === 'horizontal' && (
              <BsThreeDots className="cursor-pointer font-semibold text-black" />
            )}
            {alignment === 'vertical' && (
              <BsThreeDotsVertical className="cursor-pointer font-semibold text-black" />
            )}
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="bg-background drop-shadow-dropdown rounded-md border-1 p-2"
          align="end"
        >
          {items.map((item, index) => (
            <DropdownMenuItem
              key={index}
              className="cursor-pointer rounded-2xl px-3 py-2 text-xs font-medium"
              onClick={item.onClick}
            >
              {item.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default ActionMenu;
