import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { BottomNav } from "@/components/BottomNav";
import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";
import { Button } from "@/components/ui/button";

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

const AuthErrorState = ({ message }: { message: string }) => (
  <div className="flex min-h-svh items-center justify-center bg-background px-4 text-foreground">
    <div className="w-full max-w-lg rounded-2xl border border-border-subtle bg-surface-2 p-6 shadow-soft">
      <p className="mb-2 text-sm font-semibold text-error">Authentication failed</p>
      <h1 className="text-2xl font-semibold">Auth0 rejected this login request.</h1>
      <p className="mt-3 text-sm text-text-secondary">{message}</p>
      <div className="mt-5 rounded-xl border border-border-subtle bg-surface-1 p-4 text-sm text-text-secondary">
        Check that `VITE_AUTH0_AUDIENCE` matches an API identifier configured in
        the Auth0 tenant, then reload the app.
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button asChild>
          <Link to="/">Go home</Link>
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            window.location.href = "/dashboard";
          }}
        >
          Retry dashboard
        </Button>
      </div>
    </div>
  </div>
);

export const AppShell = () => {
  const { pathname } = useLocation();
  const { error, isAuthenticated, isLoading, loginWithRedirect } = useAuth0();
  const callbackError = new URLSearchParams(window.location.search);
  const authErrorMessage =
    error?.message ||
    callbackError.get("error_description") ||
    callbackError.get("error") ||
    "";

  useEffect(() => {
    if (!isLoading && !isAuthenticated && !authErrorMessage) {
      loginWithRedirect();
    }
  }, [authErrorMessage, isAuthenticated, isLoading, loginWithRedirect]);

  if (authErrorMessage) {
    return <AuthErrorState message={authErrorMessage} />;
  }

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
            <div
              key={pathname}
              className="mx-auto w-full max-w-[1400px] page-transition"
            >
              <Outlet />
            </div>
          </div>
        </main>
      </div>
      <BottomNav />
    </div>
  );
};
