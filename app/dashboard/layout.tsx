import type React from "react";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DashboardSidebar } from "@/components/dashboard-sidebar";

export const metadata: Metadata = {
  title: "Dashboard | Portfolio",
  description: "Manage your portfolio content",
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Check if user is authenticated
  const cookieStore = cookies();
  const isAuthenticated = (await cookieStore).get("auth")?.value === "true";

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    redirect("/login");
  }

  return (
    <div className="flex flex-col md:flex-row h-screen">
      <DashboardSidebar />
      <main className="flex-1 overflow-auto p-6 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">
        {children}
      </main>
    </div>
  );
}
