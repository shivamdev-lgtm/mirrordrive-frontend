import { Mail } from "lucide-react";
import { Logo } from "./Logo";

export const Footer = () => {
  return (
    <footer className="border-t border-border-subtle bg-surface-1">
      <div className="container mx-auto px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-sm text-sm text-text-secondary">
              Cloud mirroring for people who want downloads saved to Google
              Drive without keeping a local machine awake.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Product</h4>
            <a href="/#features" className="block text-sm text-text-secondary transition-smooth hover:text-foreground">
              Features
            </a>
            <a href="/#pricing" className="block text-sm text-text-secondary transition-smooth hover:text-foreground">
              Pricing
            </a>
            <a href="/about" className="block text-sm text-text-secondary transition-smooth hover:text-foreground">
              About
            </a>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Legal</h4>
            <a
              href={import.meta.env.VITE_PRIVACY_POLICY_URL}
              className="block text-sm text-text-secondary transition-smooth hover:text-foreground"
            >
              Privacy Policy
            </a>
            <a
              href={import.meta.env.VITE_TERMS_CONDITIONS_URL}
              className="block text-sm text-text-secondary transition-smooth hover:text-foreground"
            >
              Terms
            </a>
            <a
              href="/refund-policy"
              className="block text-sm text-text-secondary transition-smooth hover:text-foreground"
            >
              Refund Policy
            </a>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Contact</h4>
            <a
              href="mailto:support@mirrordrive.xyz"
              className="flex items-center gap-2 text-sm text-text-secondary transition-smooth hover:text-foreground"
            >
              <Mail className="h-4 w-4" />
              support@mirrordrive.xyz
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-border-subtle pt-6 text-sm text-text-tertiary">
          © 2026 MirrorDrive. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
