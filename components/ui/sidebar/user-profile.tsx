'use client';

import { User } from 'lucide-react';
import Link from 'next/link';
import { SidebarMenuButton } from './sidebar';
import { Avatar, AvatarImage, AvatarFallback } from '@radix-ui/react-avatar';

type UserProfileProps = {
  user?: {
    name: string;
    image?: string;
  };
};

export function UserProfile({
  user = { name: 'Admin User', image: '/user.jpeg' },
}: UserProfileProps) {
  return (
    <Link href="/profile" passHref>
      <SidebarMenuButton
        className="w-full items-center justify-start gap-2 text-gray-500"
        size="lg"
      >
        <Avatar className="h-8 w-8">
          <AvatarImage src={user.image} alt={user.name} />
          <AvatarFallback>
            <User className="mt-1 ml-2 h-6 w-6" />
          </AvatarFallback>
        </Avatar>
        <span className="font-semibold">{user.name}</span>
      </SidebarMenuButton>
    </Link>
  );
}
