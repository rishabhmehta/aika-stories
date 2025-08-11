import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex text-xs font-medium w-fit items-center text-black rounded-2xl transition-colors',
  {
    variants: {
      variant: {
        sleep: 'bg-sleep',
        morning: 'bg-morning',
        focus: 'bg-focus',
        wellness: 'bg-wellness',
        evening: 'bg-evening',
        premium: 'bg-premium text-white',
        published: 'bg-published text-success',
        draft: 'bg-toast-draft text-draft ',
        session: 'bg-session',
        time: 'bg-time',
        free: 'bg-[#E0E0E0] text-[#000000]',
        trial: 'bg-[#EBD6AB] text-[#875A00]',
        active: 'bg-[#E6F8F3] text-[#00876F]',
        inactive: 'bg-[#FEEBE7] text-[#F53210]',
        role: 'bg-grayscale-300 text-black',
        reminder: 'bg-#FEEBE7',
        subscriptionAlert: 'inactive',
        newContentAlert: 'bg-#F2E7F8',
        promotional: 'bg-#DEF7FB',
      },
      size: {
        default: 'px-2.5 py-2',
        xs: 'px-2.5 py-1.5',
      },
    },
    defaultVariants: {
      variant: 'sleep',
      size: 'default',
    },
  },
);

export type BadgeVariants = VariantProps<typeof badgeVariants>['variant'];

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, children, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props}>
      <div className="inline-flex items-center justify-center gap-2 text-nowrap">
        {children}
      </div>
    </div>
  );
}

export { Badge, badgeVariants };
