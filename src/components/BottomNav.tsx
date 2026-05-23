import { Link, useLocation, useNavigate } from "react-router-dom";
import { Download, LayoutDashboard, Plus, User } from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";
import { cn } from "@/lib/utils";

const items = [
  { label: "Dashboard", route: "/dashboard", icon: LayoutDashboard },
  { label: "Downloads", route: "/mirrors", icon: Download },
];

export const BottomNav = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth0();

  const handleCreateDownload = () => {
    navigate("/dashboard#create-mirror");

    window.setTimeout(() => {
      window.dispatchEvent(new Event("mirrordrive:focus-create-mirror"));
    }, 160);
  };

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-border-subtle bg-surface-2/95 px-3 pb-[calc(env(safe-area-inset-bottom)+8px)] pt-2 backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-4 items-end gap-1">
        {items.map((item) => {
          const active =
            pathname === item.route || pathname.startsWith(`${item.route}/`);
          return (
            <Link
              key={item.route}
              to={item.route}
              className={cn(
                "flex min-h-11 flex-col items-center justify-center gap-1 rounded-lg text-xs font-medium transition-smooth",
                active ? "text-primary" : "text-text-tertiary hover:text-foreground"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span className="hidden min-[360px]:block">{item.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={handleCreateDownload}
          className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lift transition-smooth active:scale-95"
          aria-label="Create download"
        >
          <Plus className="h-5 w-5" />
        </button>

        <div className="flex min-h-11 flex-col items-center justify-center gap-1 rounded-lg text-xs font-medium text-text-tertiary">
          {user?.picture ? (
            <img
              src={user.picture}
              alt=""
              className="h-5 w-5 rounded-full object-cover"
            />
          ) : (
            <User className="h-5 w-5" />
          )}
          <span className="hidden min-[360px]:block">Profile</span>
        </div>
      </div>
    </nav>
  );
};
