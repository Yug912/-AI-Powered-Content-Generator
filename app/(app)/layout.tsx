"use client";

import { useEffect, useState } from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { TopNav } from "@/components/dashboard/top-nav";
import type { SafeUser } from "@/types";

async function getUser(): Promise<SafeUser> {
  const response = await fetch("/api/auth/me", { cache: "no-store" });
  const data = await response.json();
  if (!data.user) throw new Error("Unauthorized");
  return data.user;
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<SafeUser | null>(null);

  useEffect(() => {
    getUser().then(setUser).catch(() => window.location.assign("/login"));
  }, []);

  if (!user) {
    return <div className="grid min-h-screen place-items-center text-sm text-muted-foreground">Loading workspace...</div>;
  }

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[18rem_1fr]">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="min-w-0">
        <TopNav user={user} onMenu={() => setSidebarOpen(true)} />
        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
