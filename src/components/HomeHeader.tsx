import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CreditCard,
  Download,
  Layers3,
  LayoutDashboard,
  LogIn,
  LogOut,
  Mail,
  Menu,
  Info,
  Settings,
  ShieldCheck,
  Sparkles,
  UserCircle,
  UserPlus,
  Workflow,
} from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { href: "/#features", label: "Features", icon: Sparkles },
  { href: "/#workflow", label: "Workflow", icon: Workflow },
  { href: "/#pricing", label: "Pricing", icon: CreditCard },
  { href: "/about", label: "About", icon: Info },
  { href: "mailto:support@mirrordrive.xyz", label: "Support", icon: Mail },
];

export const HomeHeader = () => {
  const { loginWithRedirect, isAuthenticated, isLoading, user, logout } =
    useAuth0();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-surface-0/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <Logo />

        <nav className="hidden items-center gap-2 rounded-full border border-border-subtle bg-surface-2/75 p-1 text-sm font-medium text-text-secondary shadow-soft md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-full px-4 py-2 transition-smooth hover:bg-surface-3 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          {isAuthenticated ? (
            <>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => navigate("/dashboard")}
              >
                Dashboard
                <ArrowRight className="h-4 w-4" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Open profile menu"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user?.picture} />
                      <AvatarFallback className="bg-surface-3 text-xs">
                        {(user?.name ?? "U").slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-72 border-border-subtle bg-surface-3 p-2"
                >
                  <DropdownMenuLabel className="p-2">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={user?.picture} />
                        <AvatarFallback className="bg-primary/15 text-sm text-primary">
                          {(user?.name ?? user?.email ?? "U").slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {user?.name ?? "MirrorDrive user"}
                        </p>
                        <p className="truncate text-xs font-normal text-text-secondary">
                          {user?.email ?? "Signed in"}
                        </p>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate("/dashboard")}>
                    <LayoutDashboard className="mr-2 h-4 w-4 text-primary" />
                    Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/mirrors")}>
                    <Download className="mr-2 h-4 w-4 text-primary" />
                    Downloads
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/profile")}>
                    <UserCircle className="mr-2 h-4 w-4 text-primary" />
                    View profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/settings")}>
                    <Settings className="mr-2 h-4 w-4 text-primary" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem disabled>
                    <CreditCard className="mr-2 h-4 w-4" />
                    Billing
                    <span className="ml-auto text-xs text-text-tertiary">
                      Soon
                    </span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="text-error focus:text-error"
                    onClick={() =>
                      logout({
                        logoutParams: { returnTo: window.location.origin },
                      })
                    }
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                size="sm"
                disabled={isLoading}
                onClick={() => loginWithRedirect()}
              >
                <LogIn className="h-4 w-4" />
                Login
              </Button>
              <Button
                size="sm"
                disabled={isLoading}
                onClick={() => loginWithRedirect()}
              >
                <UserPlus className="h-4 w-4" />
                Register
              </Button>
            </>
          )}
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent className="flex w-[88vw] max-w-sm flex-col border-border-subtle bg-surface-1 p-0">
            <SheetHeader className="border-b border-border-subtle p-5 text-left">
              <div className="flex items-start justify-between gap-4 pr-9">
                <Logo />
                <ThemeToggle withTooltip={false} />
              </div>
              <SheetTitle className="sr-only">MirrorDrive menu</SheetTitle>
              <SheetDescription className="sr-only">
                Navigate MirrorDrive public pages and account actions.
              </SheetDescription>
            </SheetHeader>

            <div className="flex-1 space-y-6 overflow-y-auto p-5">
              <div className="rounded-2xl border border-border-subtle bg-surface-2 p-4">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                  <Layers3 className="h-4 w-4 text-primary" />
                  Product
                </div>
                <div className="space-y-1">
                  {navItems.map((item) => (
                    <SheetClose asChild key={item.label}>
                      <a
                        href={item.href}
                        className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium text-text-secondary transition-smooth hover:bg-surface-3 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <item.icon className="h-4 w-4 text-primary" />
                        {item.label}
                      </a>
                    </SheetClose>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-border-subtle bg-surface-2 p-4">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                  <ShieldCheck className="h-4 w-4 text-success" />
                  Your account
                </div>
                <p className="mb-4 text-sm text-text-secondary">
                  Private account access with download history and Google Drive
                  links only you can see.
                </p>
                {isAuthenticated ? (
                  <div className="space-y-2">
                    <Button
                      className="w-full"
                      onClick={() => navigate("/dashboard")}
                    >
                      Open dashboard
                    </Button>
                    <Button
                      variant="secondary"
                      className="w-full justify-start"
                      onClick={() => navigate("/mirrors")}
                    >
                      <Download className="h-4 w-4" />
                      Downloads
                    </Button>
                    <Button
                      variant="secondary"
                      className="w-full justify-start"
                      onClick={() => navigate("/profile")}
                    >
                      <UserCircle className="h-4 w-4" />
                      View profile
                    </Button>
                    <Button
                      variant="secondary"
                      className="w-full justify-start"
                      onClick={() => navigate("/settings")}
                    >
                      <Settings className="h-4 w-4" />
                      Settings
                    </Button>
                    <Button
                      variant="secondary"
                      className="w-full"
                      onClick={() =>
                        logout({
                          logoutParams: { returnTo: window.location.origin },
                        })
                      }
                    >
                      Sign out
                    </Button>
                  </div>
                ) : (
                  <div className="grid gap-2">
                    <Button
                      disabled={isLoading}
                      onClick={() => loginWithRedirect()}
                    >
                      <UserPlus className="h-4 w-4" />
                      Register
                    </Button>
                    <Button
                      variant="secondary"
                      disabled={isLoading}
                      onClick={() => loginWithRedirect()}
                    >
                      <LogIn className="h-4 w-4" />
                      Login
                    </Button>
                  </div>
                )}
              </div>
            </div>

            <div className="border-t border-border-subtle p-5 text-xs text-text-tertiary">
              Cloud mirroring for files you want saved to Google Drive.
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};
