"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, UserCheck, BookOpen, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Students", href: "/dashboard/student", icon: Users },
  { name: "Teachers", href: "/dashboard/teacher", icon: UserCheck },
  { name: "Subjects", href: "/dashboard/subjects", icon: BookOpen },
  { name: "Settings", href: "/dashboard/admin", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="hidden lg:flex w-64 flex-col fixed inset-y-0 z-50 glass border-r">
      <div className="flex h-16 shrink-0 items-center px-6">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Nexus<span className="text-primary">Edu</span>
        </h1>
      </div>
      <nav className="flex flex-1 flex-col px-4 py-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent/10 hover:text-foreground"
              )}
            >
              <item.icon
                className={cn(
                  "mr-3 h-5 w-5 shrink-0 transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                )}
              />
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t">
        <div className="glass-panel p-4 rounded-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent pointer-events-none" />
          <div className="relative z-10 text-sm">
            <p className="font-semibold text-foreground">Pro Plan</p>
            <p className="text-muted-foreground text-xs mt-1">Unlock analytics</p>
          </div>
        </div>
      </div>
    </div>
  );
}
