import { Button } from "@/components/ui/button";
import { useAuth0 } from "@auth0/auth0-react";
import { LogIn, UserPlus, LogOut, Menu } from "lucide-react";
import { CircularSpinner } from "./ui/circular-progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Logo } from "./Logo";

export const HomeHeader = () => {
  const { loginWithRedirect, isAuthenticated, isLoading, user, logout } =
    useAuth0();

  return (
    <header className="sticky top-0 z-50 glass backdrop-blur-xl border-b border-glass-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#features"
              className="text-foreground hover:text-primary transition-smooth"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-foreground hover:text-primary transition-smooth"
            >
              Pricing
            </a>
            <a
              href="mailto:support@mirrordrive.xyz"
              className="text-foreground hover:text-primary transition-smooth"
            >
              Support
            </a>
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {isLoading && <CircularSpinner size={32} strokeWidth={6} />}
            {!isLoading && !isAuthenticated && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => loginWithRedirect()}
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Login
                </Button>
                <Button
                  variant="premium"
                  size="sm"
                  onClick={() => loginWithRedirect()}
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Register
                </Button>
              </>
            )}

            {!isLoading && isAuthenticated && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-8 w-8 rounded-full glass-hover"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user?.picture} />
                      <AvatarFallback className="gradient-primary text-white font-medium">
                        {user?.name?.[0] ?? "G"}
                        {user?.family_name?.[0] ?? "U"}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="glass border-white/10"
                  align="end"
                >
                  <DropdownMenuItem
                    className="hover:bg-destructive/20 text-destructive flex items-center p-4"
                    onClick={() =>
                      logout({
                        logoutParams: {
                          returnTo: window.location.origin,
                        },
                      })
                    }
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sign out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="glass border-white/10"
                align="end"
              >
                {/* Nav Links */}
                <DropdownMenuItem asChild>
                  <a href="#features">Features</a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="#pricing">Pricing</a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="mailto:support@mirrordrive.xyz">Support</a>
                </DropdownMenuItem>
                <div className="border-t border-white/10 my-2" />

                {/* Auth */}
                {isLoading && (
                  <div className="flex justify-center py-2">
                    <CircularSpinner size={24} strokeWidth={4} />
                  </div>
                )}
                {!isLoading && !isAuthenticated && (
                  <>
                    <DropdownMenuItem
                      className="flex items-center"
                      onClick={() => loginWithRedirect()}
                    >
                      <LogIn className="mr-2 h-4 w-4" /> Login
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="flex items-center"
                      onClick={() => loginWithRedirect()}
                    >
                      <UserPlus className="mr-2 h-4 w-4" /> Register
                    </DropdownMenuItem>
                  </>
                )}
                {!isLoading && isAuthenticated && (
                  <DropdownMenuItem
                    className="flex items-center text-destructive"
                    onClick={() => logout()}
                  >
                    <LogOut className="mr-2 h-4 w-4" /> Sign out
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
};
