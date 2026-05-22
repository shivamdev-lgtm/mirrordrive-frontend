import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle,
  Cloud,
  Github,
  LifeBuoy,
  Mail,
  RadioTower,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";

const productLinks = [
  { label: "Features", href: "/#features" },
  { label: "Workflow", href: "/#workflow" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/about" },
];

const accountLinks = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Downloads", href: "/mirrors" },
  { label: "Profile", href: "/profile" },
  { label: "Settings", href: "/settings" },
];

const legalLinks = [
  {
    label: "Privacy Policy",
    href: import.meta.env.VITE_PRIVACY_POLICY_URL,
  },
  {
    label: "Terms",
    href: import.meta.env.VITE_TERMS_CONDITIONS_URL,
  },
  { label: "Refund Policy", href: "/refund-policy" },
];

const footerSignals = [
  { label: "Google Drive delivery", icon: Cloud },
  { label: "Live progress", icon: RadioTower },
  { label: "Private account access", icon: ShieldCheck },
];

const FooterLink = ({ href, label }: { href: string; label: string }) => {
  const isExternal = href?.startsWith("http");
  const className =
    "block rounded-md py-1 text-sm text-text-secondary transition-smooth hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  if (isExternal) {
    return (
      <a href={href} className={className} rel="noreferrer" target="_blank">
        {label}
      </a>
    );
  }

  return (
    <Link to={href} className={className}>
      {label}
    </Link>
  );
};

export const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-border-subtle bg-surface-0">
      <div className="absolute inset-0 hero-radial-glow opacity-60" />
      <div className="absolute inset-0 bg-dot-pattern opacity-20" />

      <div className="container relative mx-auto px-4 py-14 sm:px-6 lg:py-16">
        <div className="mb-10 rounded-3xl border border-border-subtle bg-surface-2/85 p-5 shadow-soft enterprise-ring sm:p-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="mb-3 text-sm font-semibold text-primary">
                MirrorDrive
              </p>
              <h2 className="max-w-3xl text-2xl font-semibold sm:text-3xl">
                Cloud downloads that end where your work already lives.
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-text-secondary sm:text-base">
                Paste a source, track progress, and open the finished file from
                Google Drive without keeping a local machine awake.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button asChild>
                <Link to="/dashboard">
                  Open dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary">
                <Link to="/support">
                  Support
                  <LifeBuoy className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.35fr_2fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-6 text-text-secondary">
              Cloud mirroring for people who want downloads saved to Google
              Drive with clear status, private access, and a final link they can
              trust.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {footerSignals.map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-2 px-3 py-1.5 text-xs font-medium text-text-secondary"
                >
                  <item.icon className="h-3.5 w-3.5 text-primary" />
                  {item.label}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <h4 className="mb-4 text-sm font-semibold text-foreground">
                Product
              </h4>
              <div className="space-y-1">
                {productLinks.map((item) => (
                  <FooterLink key={item.label} {...item} />
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold text-foreground">
                Account
              </h4>
              <div className="space-y-1">
                {accountLinks.map((item) => (
                  <FooterLink key={item.label} {...item} />
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold text-foreground">
                Legal
              </h4>
              <div className="space-y-1">
                {legalLinks.map((item) => (
                  <FooterLink key={item.label} {...item} />
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-surface-2 p-5">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Mail className="h-5 w-5" />
            </div>
            <h4 className="text-sm font-semibold text-foreground">
              Need help?
            </h4>
            <p className="mt-2 text-sm text-text-secondary">
              Share the download source, visible status, and expected Drive
              destination.
            </p>
            <div className="mt-5 space-y-3">
              <a
                href="mailto:support@mirrordrive.xyz"
                className="flex items-center gap-2 text-sm font-medium text-primary transition-smooth hover:text-primary-glow"
              >
                <Mail className="h-4 w-4" />
                support@mirrordrive.xyz
              </a>
              <Link
                to="/support"
                className="flex items-center gap-2 text-sm font-medium text-text-secondary transition-smooth hover:text-foreground"
              >
                <CheckCircle className="h-4 w-4 text-success" />
                Open support page
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-border-subtle pt-6 text-sm text-text-tertiary md:flex-row md:items-center md:justify-between">
          <p>© 2026 MirrorDrive. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <Github className="h-4 w-4" />
            <span>Built for cloud mirroring workflows.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
