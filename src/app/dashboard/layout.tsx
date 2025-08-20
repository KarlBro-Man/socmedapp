import React from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { getServerSession } from "next-auth";
import { redirect, RedirectType } from "next/navigation";

const layout = async ({
  children,
}: Readonly<{ children: React.ReactNode }>) => {
  const session = await getServerSession();
  if (!session) {
    return redirect("/login", RedirectType.push);
  }
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex flex-row min-h-screen w-full">
        <SidebarTrigger />
        <div className="flex-1">{children}</div>
      </main>
    </SidebarProvider>
  );
};

export default layout;
