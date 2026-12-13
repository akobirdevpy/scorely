import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { LayoutDashboard, BookOpen, PenLine, Headphones } from "lucide-react";
import { Logo } from "./Logo";
import { student } from "@/data/mock";

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/practice", label: "Practice", icon: Headphones },
  { to: "/practice/reading", label: "Reading test", icon: BookOpen },
  { to: "/practice/writing", label: "Writing", icon: PenLine },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-surface">
      <header className="sticky top-0 z-30 border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-8 px-5">
          <Logo to="/dashboard" />
          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} activeOptions={{ exact: true }}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground"
                activeProps={{ className: "bg-muted font-medium !text-foreground" }}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden text-right text-xs leading-tight sm:block">
              <span className="block font-medium text-foreground">{student.name}</span>
              <span className="text-muted-foreground">Target band {student.target}</span>
            </span>
            <Link to="/signin" className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground" aria-label="Account">
              {student.initials}
            </Link>
          </div>
        </div>
        <nav className="flex gap-1 overflow-x-auto border-t border-border px-3 py-2 md:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }}
              className="flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs text-muted-foreground"
              activeProps={{ className: "bg-muted font-medium !text-foreground" }}>
              <n.icon className="h-3.5 w-3.5" />{n.label}
            </Link>
          ))}
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}
