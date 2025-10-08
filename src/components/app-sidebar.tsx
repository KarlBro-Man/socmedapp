import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import {
  Calendar,
  CirclePlus,
  SquareUserRound,
  House,
  BookDashed,
  Rows4,
  Users,
  Settings,
} from "lucide-react";

import Link from "next/link";
import { IoIosSend } from "react-icons/io";
import { Large, Tiny } from "./ui/Typography";
import { IoChevronDown } from "react-icons/io5";
import { Button } from "./ui/button";

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="flex p-0">
        <SidebarMenu className="flex w-full">
          <SidebarMenuItem className="flex h-[100px] items-center px-2">
            <SidebarMenuButton asChild>
              <Link href="#">
                <div className="flex flex-row gap-1 ">
                  <IoIosSend size={32} className="text-primary" />
                  <Large className="text-primary">Socmedapp</Large>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <hr />
      <SidebarContent className="flex px-2 pt-6">
        {/* <SidebarGroup>
          <SidebarGroupLabel>Post Scheduling</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/dashboard">
                    <CirclePlus />
                    <span>New Post</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/dashboard/posts">
                    <Calendar />
                    <span>Scheduled</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/dashboard/createpost">
                    <Calendar />
                    <span>Generate post</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/dashboard/accounts">
                    <SquareUserRound />
                    <span>Accounts</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/dashboard/details">
                    <SquareUserRound />
                    <span>Business Details</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup> */}
        <Button asChild>
          <Link href="/dashboard/new">Create Drafts</Link>
        </Button>
        <SidebarGroup>
          <SidebarGroupLabel>Overview</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {/* <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/dashboard/home">
                    <House />
                    <span>Dashboard</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem> */}
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/dashboard/drafts">
                    <BookDashed />
                    <span>Saved Drafts</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="/dashboard/queue">
                    <Rows4 />
                    <span>Post Queue</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/dashboard/socialaccounts">
                    <Users />
                    <span>Social Accounts</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/dashboard/settings">
                    <Settings />
                    <span>Settings</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="flex flex-col h-[120px] border-t px-6 py-2 items-baseline justify-center">
        <Tiny>Account</Tiny>
        <div className="flex flex-col gap-0 w-full">
          <div className="flex flex-row items-center justify-between gap-2 w-full">
            <Large className="text-[16px]">Boopbeepdoobap</Large>
            <span>
              <IoChevronDown />
            </span>
          </div>
          <Tiny>email@gmail.com</Tiny>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
