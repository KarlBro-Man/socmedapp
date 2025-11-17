import React from "react";
import { Separator } from "./ui/separator";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";
import { Button } from "./ui/button";
import { getServerSession } from "next-auth";
import { IoIosSend } from "react-icons/io";

const Header = async () => {
  const session = await getServerSession();
  return (
    <div>
      <header className="flex flex-row py-4 px-10 w-full justify-between bg-white">
        <div className="flex items-center ">
          <Link
            href="/"
            className="flex cursor-pointer items-center justify-center gap-1"
          >
            <IoIosSend size={32} className="text-primary" />
            <span className="font-bold text-xl text-primary">Photomata</span>
          </Link>
          {/* <NavigationMenu className="ml-5">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/about">About</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/features">Features</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/pricing">Pricing</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu> */}
        </div>

        {!session ? (
          <div className="flex flex-row items-center justify-between gap-3">
            <Link href="/login">
              <Button size="sm" variant="outline" className="cursor-pointer">
                Login
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm" className="cursor-pointer">
                Register
              </Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-row items-center justify-between gap-3">
            <Link href="/dashboard/home">
              <Button size="sm" className="cursor-pointer">
                Go to dashboard
              </Button>
            </Link>
          </div>
        )}
      </header>
      <Separator />
    </div>
  );
};

export default Header;
