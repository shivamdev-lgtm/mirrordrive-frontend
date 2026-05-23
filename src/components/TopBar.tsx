import { useLocation, useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";

const getPageTitle = (pathname: string) => {
  if (pathname.startsWith("/mirrors/")) return "Download details";
  if (pathname.startsWith("/mirrors")) return "Downloads";
  if (pathname.startsWith("/profile")) return "Profile";
  if (pathname.startsWith("/settings")) return "Settings";
  return "Dashboard";
};

const getBreadcrumb = (pathname: string) => {
  if (pathname.startsWith("/mirrors/")) return ["Downloads", "Details"];
  if (pathname.startsWith("/mirrors")) return ["Downloads", "All"];
  if (pathname.startsWith("/profile")) return ["Account", "Profile"];
  if (pathname.startsWith("/settings")) return ["Account", "Settings"];
  return ["Home", "Dashboard"];
};

export const TopBar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const title = getPageTitle(pathname);
  const breadcrumb = getBreadcrumb(pathname);

  const handleNewDownload = () => {
    navigate("/dashboard#create-mirror", {
      replace:
        pathname === "/dashboard" && window.location.hash === "#create-mirror",
    });

    document
      .getElementById("create-mirror")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });

    window.setTimeout(() => {
      window.dispatchEvent(new Event("mirrordrive:focus-create-mirror"));
    }, 160);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-surface-0/90 backdrop-blur">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <Logo className="lg:hidden" />
          <div className="hidden min-w-0 sm:block">
            <div className="flex items-center gap-2 text-xs font-medium text-text-tertiary">
              {breadcrumb.map((item, index) => (
                <span key={item} className="flex items-center gap-2">
                  <span>{item}</span>
                  {index < breadcrumb.length - 1 && <span>/</span>}
                </span>
              ))}
            </div>
            <h1 className="truncate text-xl font-semibold text-foreground">
              {title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button type="button" size="sm" onClick={handleNewDownload}>
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">New download</span>
          </Button>
        </div>
      </div>
    </header>
  );
};
