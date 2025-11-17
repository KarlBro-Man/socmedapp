// layout.tsx (server component)
import React from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import SessionProviderWrapper from "@/components/SessionProviderWrapper";
import { authOptions } from "../api/auth/[...nextauth]/route";

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const session = await getServerSession(authOptions);
  console.log(session);

  if (!session) return redirect("/login");
  if (!session.onboarded) return redirect("/onboarding");

  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex flex-row min-h-screen w-full">
        <div className="flex-1">
          <SessionProviderWrapper session={session}>
            {children}
          </SessionProviderWrapper>
        </div>
      </main>
    </SidebarProvider>
  );
};

export default Layout;
