import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { BottomNav } from "@/components/BottomNav";
import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";

const ShellSkeleton = () => (
  <div className="min-h-svh bg-background">
    <div className="flex">
      <div className="hidden min-h-svh w-60 border-r border-border-subtle bg-surface-1 lg:block" />
      <main className="flex min-h-svh flex-1 flex-col">
        <div className="h-16 border-b border-border-subtle bg-surface-0" />
        <div className="space-y-6 p-4 sm:p-6 lg:p-8">
          <div className="h-9 w-56 animate-pulse rounded-lg bg-surface-2" />
          <div className="grid gap-4 md:grid-cols-3">
            <div className="h-28 animate-pulse rounded-xl bg-surface-2" />
            <div className="h-28 animate-pulse rounded-xl bg-surface-2" />
            <div className="h-28 animate-pulse rounded-xl bg-surface-2" />
          </div>
        </div>
      </main>
    </div>
  </div>
);

export const AppShell = () => {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      loginWithRedirect();
    }
  }, [isAuthenticated, isLoading, loginWithRedirect]);

  if (isLoading || !isAuthenticated) {
    return <ShellSkeleton />;
  }

  return (
    <div className="min-h-svh bg-background text-foreground">
      <div className="flex min-h-svh">
        <Sidebar />
        <main className="flex min-h-svh flex-1 flex-col pb-24 lg:pb-0">
          <TopBar />
          <div className="flex-1 px-4 py-5 sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-[1400px] page-fade">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
      <BottomNav />
    </div>
  );
};
