
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { Suspense } from "react";

export function AppSidebar() {
   return (
    <Suspense
      fallback={
        <aside className="hidden h-screen w-64 shrink-0 border-r bg-background md:flex" />
      }
    >
      <AppSidebarContent />
    </Suspense>
  );
  function AppSidebarContent() {
  const pathname = usePathname();

  return (
    <aside className="hidden h-screen w-64 shrink-0 border-r bg-background md:flex md:flex-col">
      <div className="flex h-16 items-center gap-3 border-b px-6">
        <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <span className="font-bold">R</span>
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight">RetailOS</h1>
          <p className="text-xs text-muted-foreground">
            Retail management
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
        {navigation.map((group) => (
          <div key={group.title} className="space-y-2">
            <h2 className="px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {group.title}
            </h2>

            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = pathname === item.url ||
                  pathname.startsWith(`${item.url}/`);
                const Icon = item.icon;

                return (
                  <Link
                    key={item.url}
                    href={item.url}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <Icon className="size-4" />
                    {item.title}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t p-4">
        <div className="rounded-lg bg-muted/60 p-3">
          <p className="text-sm font-medium">Lunelle Store</p>
          <p className="text-xs text-muted-foreground">
            Meknes, Morocco
          </p>
        </div>
      </div>
    </aside>
  );
}


  
}
