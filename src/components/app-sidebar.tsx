"use client";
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
  Images,
  CalendarDays,
} from "lucide-react";

import Link from "next/link";
import { IoIosSend } from "react-icons/io";
import { Large, Tiny } from "./ui/Typography";
import { IoChevronDown } from "react-icons/io5";
import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import axios from "axios";

export function AppSidebar() {
  const [userDetails, setUserDetails] = useState<any>();
  useEffect(() => {
    const getUserDetails = async () => {
      try {
        const response = await axios.get("/api/getUser");
        const dbUserDetails = response.data.data;
        console.log("dbUserDetails", dbUserDetails);
        setUserDetails(dbUserDetails);
      } catch (e) {
        console.error(e);
      }
    };
    getUserDetails();
  }, []);
  return (
    <Sidebar>
      <SidebarHeader className="flex p-0">
        <SidebarMenu className="flex w-full">
          <SidebarMenuItem className="flex h-[100px] items-center px-2 ">
            <SidebarMenuButton
              asChild
              className="hover:bg-white focus:bg-white active:bg-white"
            >
              <Link href="/dashboard/home">
                <div className="flex flex-row gap-1 items-center">
                  <IoIosSend size={32} className="text-primary" />
                  <Large className="text-primary">Photomata</Large>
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
        {/* <Button asChild>
          <Link href="/dashboard/new">Create Drafts</Link>
        </Button> */}
        <SidebarGroup>
          <SidebarGroupLabel>Overview</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/dashboard/home">
                    <House />
                    <span>Dashboard</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/dashboard/posts">
                    <BookDashed />
                    <span>Upcoming Posts</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="/dashboard/calendar">
                    <CalendarDays />
                    <span>Post Calendar</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/dashboard/library">
                    <Images />
                    <span>Library</span>
                  </Link>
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

        <Popover>
          {/* This is the clickable element */}
          <PopoverTrigger asChild>
            <div className="flex flex-col gap-0 w-full cursor-pointer">
              <div className="flex flex-row items-center justify-between gap-2 w-full hover:underline">
                <Large className="text-[16px]">
                  {userDetails?.username || "Loading..."}
                </Large>
                <span>
                  <IoChevronDown />
                </span>
              </div>
              <Tiny className="hover:underline">
                {userDetails?.email || "Loading..."}
              </Tiny>
            </div>
          </PopoverTrigger>

          {/* This is the popover content */}
          <PopoverContent className="w-60 p-4">
            <div className="flex flex-col gap-2">
              {/* <Link
                href="/dashboard/profile"
                className="hover:bg-gray-100 p-2 rounded"
              >
                Profile
              </Link> */}
              <Link
                href="/dashboard/settings"
                className="hover:bg-gray-100 p-2 rounded"
              >
                Settings
              </Link>
              <button
                className="hover:bg-gray-100 p-2 rounded text-left cursor-pointer"
                onClick={() => signOut()}
              >
                Logout
              </button>
            </div>
          </PopoverContent>
        </Popover>
      </SidebarFooter>
    </Sidebar>
  );
}
