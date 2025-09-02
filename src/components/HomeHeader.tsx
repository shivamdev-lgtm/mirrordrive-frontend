import { Button } from "@/components/ui/button";
import { useAuth0 } from "@auth0/auth0-react";
import { Crown, LogIn, UserPlus } from "lucide-react";
import { CircularSpinner } from "./ui/circular-progress";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import { LogOut, Settings, User } from "lucide-react";
import { Link } from "react-router-dom";
export const HomeHeader = () => {
  const { loginWithRedirect, isAuthenticated, isLoading, user, logout } =
    useAuth0();

  return (
    <header className="sticky top-0 z-50 glass backdrop-blur-xl border-b border-glass-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="flex items-center space-x-3">
              <div className="p-2 gradient-primary rounded-lg glow">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-primary bg-clip-text pl-2">
                  Mirror Vault
                </h1>
                <p className="text-xs text-muted-foreground">
                  Premium Cloud Mirroring
                </p>
              </div>
            </div>
          </Link>

          {/* Navigation */}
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
              href="#support"
              className="text-foreground hover:text-primary transition-smooth"
            >
              Support
            </a>
          </nav>

          {/* Auth Buttons */}
          {isLoading && <CircularSpinner size={32} strokeWidth={6} />}
          {!isLoading && !isAuthenticated ? (
            <div className="flex items-center space-x-3">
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
                onClick={() => {
                  loginWithRedirect();
                }}
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Register
              </Button>
            </div>
          ) : (
            !isLoading && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-8 w-8 rounded-full glass-hover"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/placeholder-avatar.png" />
                      <AvatarFallback className="gradient-primary text-white font-medium">
                        {user?.picture?.length !== 0 ? (
                          <img src={user?.picture} />
                        ) : (
                          (user?.name ?? "G")[0] + (user?.family_name ?? "U")[0] // for guest user
                        )}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="glass border-white/10"
                  align="end"
                >
                  <DropdownMenuItem className="hover:bg-white/10 flex items-center p-4 pt-4">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="hover:bg-white/10 flex items-center p-4">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Account Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-white/10" />
                  <DropdownMenuItem className="hover:bg-destructive/20 text-destructive flex items-center p-4">
                    <Button
                      variant="ghost"
                      className="w-full justify-start p-2"
                      onClick={() => {
                        logout();
                      }}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Sign out</span>
                    </Button>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )
          )}
        </div>
      </div>
    </header>
  );
};
