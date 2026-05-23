import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ChevronLeft,
  CreditCard,
  Download,
  LayoutDashboard,
  LogOut,
  Settings,
} from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", route: "/dashboard", icon: LayoutDashboard },
  { label: "Downloads", route: "/mirrors", icon: Download },
  { label: "Settings", route: "/settings", icon: Settings },
];

const futureItems = [
  { label: "Billing", icon: CreditCard },
];

export const Sidebar = () => {
  const { pathname } = useLocation();
  const { user, logout } = useAuth0();
  const [collapsed, setCollapsed] = useState(() => {
    return localStorage.getItem("mirrordrive.sidebar.collapsed") === "true";
  });

  useEffect(() => {
    localStorage.setItem(
      "mirrordrive.sidebar.collapsed",
      collapsed ? "true" : "false"
    );
  }, [collapsed]);

  return (
    <aside
      className={cn(
        "hidden h-svh min-h-0 shrink-0 overflow-hidden border-r border-border-subtle bg-surface-1 transition-[width] duration-200 ease-out lg:sticky lg:top-0 lg:flex lg:flex-col lg:self-start",
        collapsed ? "w-16" : "w-60"
      )}
    >
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-border-subtle px-3">
        <Logo compact={collapsed} />
        {!collapsed && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(true)}
            aria-label="Collapse sidebar"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        )}
      </div>

      {collapsed && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(false)}
          className="mx-auto mt-3"
          aria-label="Expand sidebar"
        >
          <ChevronLeft className="h-4 w-4 rotate-180" />
        </Button>
      )}

      <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-2 py-4">
        {navItems.map((item) => {
          const active = pathname === item.route || pathname.startsWith(`${item.route}/`);
          return (
            <Link
              key={item.route}
              to={item.route}
              title={collapsed ? item.label : undefined}
              className={cn(
                "group relative flex h-10 items-center gap-3 overflow-hidden rounded-lg px-3 text-sm font-medium text-text-secondary transition-smooth hover:translate-x-0.5 active:scale-[0.99]",
                active
                  ? "bg-primary/15 text-primary shadow-[inset_3px_0_0_hsl(var(--primary)),0_10px_24px_hsl(var(--primary)/0.08)]"
                  : "hover:bg-surface-2 hover:text-foreground",
                collapsed && "justify-center px-0"
              )}
            >
              <item.icon className="h-4 w-4 transition-smooth group-hover:scale-110" />
              {!collapsed && (
                <span className="transition-smooth group-hover:translate-x-0.5">
                  {item.label}
                </span>
              )}
            </Link>
          );
        })}

        <div className="my-4 border-t border-border-subtle" />

        {futureItems.map((item) => (
          <div
            key={item.label}
            title={collapsed ? `${item.label} coming soon` : undefined}
            className={cn(
              "flex h-10 cursor-not-allowed items-center gap-3 rounded-lg px-3 text-sm font-medium text-text-tertiary",
              collapsed && "justify-center px-0"
            )}
          >
            <item.icon className="h-4 w-4" />
            {!collapsed && <span>{item.label}</span>}
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-border-subtle p-3">
        <div className={cn("flex items-center gap-3", collapsed && "justify-center")}>
          <Avatar className="h-9 w-9">
            <AvatarImage src={user?.picture} />
            <AvatarFallback className="bg-surface-3 text-sm text-foreground">
              {(user?.name ?? user?.email ?? "U").slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          {!collapsed && (
            <>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {user?.name ?? "MirrorDrive user"}
                </p>
                <p className="truncate text-xs text-text-secondary">
                  {user?.email ?? "Signed in"}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() =>
                  logout({ logoutParams: { returnTo: window.location.origin } })
                }
                aria-label="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          )}
        </div>
      </div>
    </aside>
  );
};
