import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Settings, User, LogOut, Crown } from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";
import { CircularSpinner } from "./ui/circular-progress";
import { Link } from "react-router-dom";

export const Header = () => {
  const { isAuthenticated, loginWithRedirect, isLoading, user, logout, error } =
    useAuth0();

  return (
    <header className="glass border-b border-white/10 sticky top-0 z-50 backdrop-blur-xl">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex flex-col">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg gradient-primary glow">
                <Crown className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <h1 className="text-xl font-bold gradient-accent bg-clip-text pl-2">
                  Mirror Drive
                </h1>
                <p className="text-xs text-muted-foreground">
                  Premium Cloud Mirroring
                </p>
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="glass-hover">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            {isLoading ? (
              <CircularSpinner size={32} strokeWidth={8} />
            ) : isAuthenticated ? (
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
                  <DropdownMenuItem className="hover:bg-white/10">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="hover:bg-white/10">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Account Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-white/10" />
                  <DropdownMenuItem className="hover:bg-destructive/20 text-destructive">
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
            ) : (
              <button onClick={() => loginWithRedirect()}>Log in</button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
