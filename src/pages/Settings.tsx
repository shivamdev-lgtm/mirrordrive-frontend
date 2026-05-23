import { Bell, LifeBuoy, Palette, ShieldCheck } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";

export const Settings = () => {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-primary">Account</p>
        <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">
          Settings
        </h1>
        <p className="mt-2 text-text-secondary">
          Manage your preferences and account settings.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-0">
          <CardHeader className="border-b border-border-subtle">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Palette className="h-5 w-5 text-primary" />
              Appearance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-5">
            <div className="flex items-center justify-between gap-4 rounded-xl border border-border-subtle bg-surface-1 p-4">
              <div>
                <p className="font-medium">Theme</p>
                <p className="text-sm text-text-secondary">
                  Switch between light and dark mode.
                </p>
              </div>
              <ThemeToggle />
            </div>
          </CardContent>
        </Card>

        <Card className="p-0">
          <CardHeader className="border-b border-border-subtle">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Bell className="h-5 w-5 text-primary" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-5">
            <div className="flex items-center justify-between gap-4 rounded-xl border border-border-subtle bg-surface-1 p-4">
              <div>
                <p className="font-medium">Download status updates</p>
                <p className="text-sm text-text-secondary">
                  Email notifications coming soon.
                </p>
              </div>
              <Switch disabled />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-5">
          <ShieldCheck className="mb-4 h-5 w-5 text-success" />
          <h2 className="font-semibold">Security</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Manage your login and security settings from your account provider.
          </p>
        </Card>
        <Card className="p-5">
          <LifeBuoy className="mb-4 h-5 w-5 text-primary" />
          <h2 className="font-semibold">Support</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Need help? Contact{" "}
            <a
              href="mailto:support@mirrordrive.xyz"
              className="font-medium text-primary underline-offset-4 transition-smooth hover:underline"
            >
              support@mirrordrive.xyz
            </a>
            .
          </p>
        </Card>
      </div>
    </div>
  );
};
