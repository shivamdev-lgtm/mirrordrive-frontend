import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Index } from "./pages/Index";
import { NotFound } from "./pages/NotFound";
import { Auth0Provider } from "@auth0/auth0-react";
import { MirrorDetails } from "./pages/MirrorDetails";
import { Dashboard } from "./pages/Dashboard";
import { RefundPolicy } from "./pages/RefundPolicy";
import { Mirrors } from "./pages/Mirrors";
import { Profile } from "./pages/Profile";
import { Settings } from "./pages/Settings";
import { About } from "./pages/About";
import { Support } from "./pages/Support";
import { AppShell } from "./components/AppShell";
import { ThemeProvider } from "./components/ThemeProvider";

const queryClient = new QueryClient();
const App = () => (
  <Auth0Provider
    domain={import.meta.env.VITE_AUTH0_DOMAIN}
    clientId={import.meta.env.VITE_AUTH0_CLIENT_ID}
    authorizationParams={{
      redirect_uri: window.location.origin + "/dashboard",
      audience: import.meta.env.VITE_AUTH0_AUDIENCE,
    }}
  >
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route element={<AppShell />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/mirrors/" element={<Mirrors />} />
                <Route path="/mirrors/:id" element={<MirrorDetails />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/settings" element={<Settings />} />
              </Route>
              <Route path="/about" element={<About />} />
              <Route path="/support" element={<Support />} />
              <Route path="/refund-policy" element={<RefundPolicy />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  </Auth0Provider>
);

export default App;
