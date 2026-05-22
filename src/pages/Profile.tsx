import { Mail, ShieldCheck, UserCircle } from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ProfileRow = ({ label, value }: { label: string; value?: string }) => (
  <div className="rounded-xl border border-border-subtle bg-surface-1 p-4">
    <p className="text-xs font-medium uppercase text-text-tertiary">{label}</p>
    <p className="mt-1 break-all text-sm text-foreground">{value || "Not available"}</p>
  </div>
);

export const Profile = () => {
  const { user } = useAuth0();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-primary">Account</p>
        <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">
          Profile
        </h1>
        <p className="mt-2 text-text-secondary">
          Your authenticated MirrorDrive identity and workspace account details.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
        <Card className="p-6">
          <div className="flex flex-col items-center text-center">
            <Avatar className="h-24 w-24 border border-border-subtle">
              <AvatarImage src={user?.picture} />
              <AvatarFallback className="bg-primary/15 text-2xl text-primary">
                {(user?.name ?? user?.email ?? "U").slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <h2 className="mt-5 text-xl font-semibold">
              {user?.name ?? "MirrorDrive user"}
            </h2>
            <p className="mt-1 max-w-full truncate text-sm text-text-secondary">
              {user?.email ?? "Signed in"}
            </p>
          </div>
        </Card>

        <Card className="p-0">
          <CardHeader className="border-b border-border-subtle">
            <CardTitle className="flex items-center gap-2 text-lg">
              <UserCircle className="h-5 w-5 text-primary" />
              Identity details
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 pt-5 md:grid-cols-2">
            <ProfileRow label="Display name" value={user?.name} />
            <ProfileRow label="Email" value={user?.email} />
            <ProfileRow label="Auth provider" value={user?.sub?.split("|")[0]} />
            <ProfileRow label="Auth0 subject" value={user?.sub} />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-5">
          <Mail className="mb-4 h-5 w-5 text-primary" />
          <h2 className="font-semibold">Support identity</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Share your email or Auth0 subject when asking support to inspect a
            workspace issue.
          </p>
        </Card>
        <Card className="p-5">
          <ShieldCheck className="mb-4 h-5 w-5 text-success" />
          <h2 className="font-semibold">Workspace scoped</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Mirror jobs and Drive delivery links are tied to this authenticated
            user record.
          </p>
        </Card>
      </div>
    </div>
  );
};
