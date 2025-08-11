'use client';

import * as React from 'react';

import {
  LuLayoutGrid,
  LuUsers,
  LuSmartphone,
  LuHeadphones,
  LuUserRoundCog,
  LuShapes,
  LuBell,
} from 'react-icons/lu';

import { NavMain } from '@/components/ui/sidebar/nav-main';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar/sidebar';
// import Image from 'next/image';
import Link from 'next/link';
// import Logo from '@/public/aika-stories.svg';
import { UserProfile } from './user-profile';

const navList = [
  {
    title: 'Dashboard',
    url: '/',
    icon: LuLayoutGrid,
    isActive: true,
  },
  {
    title: 'Content',
    url: '/content',
    icon: LuHeadphones,
    isActive: true,
  },
  {
    title: 'Playlists',
    url: '/playlists',
    icon: LuShapes,
    isActive: true,
  },
  {
    title: 'Collections',
    url: '/collections',
    icon: LuShapes,
    isActive: true,
  },
  {
    title: 'Notifications',
    url: '/notifications',
    icon: LuBell,
    isActive: true,
  },
  // {
  //   title: 'Roles',
  //   url: '/roles',
  //   icon: LuShapes,
  //   isActive: true,
  // },
  // {
  //   title: 'Subadmins',
  //   url: '/users/admin-users',
  //   icon: LuUserRoundCog,
  //   isActive: true,
  // },
  {
    title: 'Users',
    url: '#',
    icon: LuUsers,
    isActive: false,
    items: [
      {
        title: 'App Users',
        url: '/users/app-users',
        icon: LuSmartphone,
      },
      {
        title: 'Admin Users',
        url: '/users/admin-users',
        icon: LuUserRoundCog,
      },
    ],
  },
  // {
  //   title: 'Notifications',
  //   url: '/notifications',
  //   icon: LuBell,
  //   isActive: true,
  // },
];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <Link href="/">
            <SidebarMenuItem className="flex items-center justify-center gap-2">
              <SidebarMenuButton
                size="lg"
                className="cursor-pointer bg-transparent text-black hover:bg-transparent focus:bg-transparent active:bg-transparent"
                tabIndex={-1}
                aria-label="Aika Stories logo"
                title=""
              >
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg text-black">
                  {/* <Image src={Logo} width={100} height={25} alt="logo" /> */}
                </div>
                <div className="grid flex-1 text-left text-base leading-tight">
                  <span className="pointer-events-none truncate font-bold text-black select-none">
                    Aika Stories
                  </span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </Link>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navList} />
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <UserProfile />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
