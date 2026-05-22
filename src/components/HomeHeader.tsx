import { Link, useNavigate } from "react-router-dom";
import { LogIn, Menu, UserPlus } from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Logo } from "@/components/Logo";

export const HomeHeader = () => {
  const { loginWithRedirect, isAuthenticated, isLoading, user, logout } =
    useAuth0();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-surface-0/90 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <Logo />

        <nav className="hidden items-center gap-7 text-sm font-medium text-text-secondary md:flex">
          <a href="#features" className="transition-smooth hover:text-foreground">
            Features
          </a>
          <a href="#workflow" className="transition-smooth hover:text-foreground">
            Workflow
          </a>
          <a href="#pricing" className="transition-smooth hover:text-foreground">
            Pricing
          </a>
          <a
            href="mailto:support@mirrordrive.xyz"
            className="transition-smooth hover:text-foreground"
          >
            Support
          </a>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {isAuthenticated ? (
            <>
              <Button variant="secondary" size="sm" onClick={() => navigate("/dashboard")}>
                Dashboard
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Open profile menu">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user?.picture} />
                      <AvatarFallback className="bg-surface-3 text-xs">
                        {(user?.name ?? "U").slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="border-border-subtle bg-surface-3">
                  <DropdownMenuItem
                    onClick={() =>
                      logout({
                        logoutParams: { returnTo: window.location.origin },
                      })
                    }
                  >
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
              <Button size="sm" disabled={isLoading} onClick={() => loginWithRedirect()}>
                <UserPlus className="h-4 w-4" />
                Register
              </Button>
            </>
          )}
        </div>

        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="border-border-subtle bg-surface-3">
              <DropdownMenuItem asChild>
                <a href="#features">Features</a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href="#workflow">Workflow</a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href="#pricing">Pricing</a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href="mailto:support@mirrordrive.xyz">Support</a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to={isAuthenticated ? "/dashboard" : "/"} onClick={() => !isAuthenticated && loginWithRedirect()}>
                  {isAuthenticated ? "Dashboard" : "Login"}
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};
