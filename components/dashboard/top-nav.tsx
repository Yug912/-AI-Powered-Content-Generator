"use client";

import { Bell, Menu, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/theme-toggle";
import type { SafeUser } from "@/types";

export function TopNav({ user, onMenu }: { user: SafeUser; onMenu: () => void }) {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    toast.success("Logged out");
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-20 border-b bg-background/85 px-4 py-3 backdrop-blur">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenu}>
          <Menu className="h-5 w-5" />
        </Button>
        <div className="relative hidden flex-1 md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="max-w-md pl-9" placeholder="Search prompts, documents..." />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell className="h-4 w-4" />
          </Button>
          <ThemeToggle />
          <div className="hidden items-center gap-3 rounded-md border bg-card px-3 py-2 sm:flex">
            <div className="grid h-8 w-8 place-items-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="leading-tight">
              <p className="text-sm font-medium">{user.name}</p>
              <button className="text-xs text-muted-foreground hover:text-foreground" onClick={logout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
