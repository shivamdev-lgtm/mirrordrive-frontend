import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut, Search } from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";
import { Logo } from "./Logo";
import { Skeleton } from "./ui/skeleton";
import { useDebounce } from "@/hooks/useDebounce";
import {
  useGetUserMirrors,
  GetMirrorsOrderByField,
} from "@/api/useGetUserMirrors";
import { useNavigate } from "react-router-dom";
import { humanFileSize, timeAgo } from "@/lib/utils";
import { formatStatus } from "@/lib/status";

export const Header = () => {
  const { isAuthenticated, loginWithRedirect, isLoading, user, logout } =
    useAuth0();

  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearchQuery = useDebounce(searchQuery);
  const [isFocused, setIsFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const { isLoading: isSearchLoading, data } = useGetUserMirrors(
    {
      page: 1,
      limit: 6,
      order_by: GetMirrorsOrderByField.CreatedAt,
      order: "desc",
      s: debouncedSearchQuery.trim(),
    },
    {
      enabled: isAuthenticated && debouncedSearchQuery.trim().length >= 3,
    }
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }

      if (e.key === "Escape") {
        searchInputRef.current?.blur();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="glass border-b border-white/10 sticky top-0 z-50 backdrop-blur-xl">
      <div className="container mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Logo />

        {/* Search Bar */}
        <div className="relative flex-1 max-w-md" ref={searchRef}>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search downloads..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 150)}
              className="w-full pl-10 pr-3 py-2 rounded-md border border-border focus:outline-none focus:ring focus:ring-primary bg-card text-foreground"
            />
          </div>

          {isFocused && (
            <ul className="absolute z-50 w-full mt-1 max-h-60 overflow-y-auto bg-card border border-border rounded-lg shadow-lg">
              {isSearchLoading ? (
                [0, 1, 2].map((item) => (
                  <li key={item} className="px-4 py-3 border-b last:border-b-0">
                    <Skeleton className="h-4 w-4/5" />
                    <Skeleton className="mt-2 h-3 w-3/5" />
                  </li>
                ))
              ) : data?.data.mirrors?.length ? (
                data.data.mirrors.map((mirror) => (
                  <li
                    key={mirror.task_id}
                    className="px-4 py-3 hover:bg-primary/20 cursor-pointer border-b last:border-b-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                    title={mirror.name}
                    onMouseDown={() => {
                      setIsFocused(false);
                      navigate(`/mirrors/${mirror.task_id}`);
                    }}
                  >
                    <div className="truncate">
                      <p className="font-medium text-foreground truncate">
                        {mirror.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatStatus(mirror.status)} -{" "}
                        {humanFileSize(mirror.size_bytes)} -{" "}
                        {timeAgo(mirror.created_at_utc)}
                      </p>
                    </div>
                  </li>
                ))
              ) : (
                <li className="px-4 py-4 text-muted-foreground">
                  {searchQuery.length < 3
                    ? "Type at least 3 characters to search"
                    : `No results found for "${searchQuery}"`}
                </li>
              )}
            </ul>
          )}
        </div>

        {/* User Auth */}
        <div className="flex items-center gap-4">
          {isLoading ? (
            <Skeleton className="h-8 w-8 rounded-full" />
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
                        (user?.name ?? "G")[0] + (user?.family_name ?? "U")[0]
                      )}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="glass border-white/10"
                align="end"
              >
                <DropdownMenuItem className="hover:bg-destructive/20 text-destructive">
                  <Button
                    variant="ghost"
                    className="w-full justify-start p-2"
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
                  </Button>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button onClick={() => loginWithRedirect()}>Log in</Button>
          )}
        </div>
      </div>
    </header>
  );
};
