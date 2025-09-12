import { Mail } from "lucide-react";
import { Logo } from "./Logo";

export const Footer = () => {
  return (
    <footer className="bg-card/50 backdrop-blur-sm border-t border-border mt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground">
              The most reliable and fastest cloud mirroring service for all your
              file transfer needs.
            </p>
          </div>

          {/* Legal Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Legal</h4>
            <div className="space-y-2">
              <a
                href={import.meta.env.VITE_PRIVACY_POLICY_URL}
                className="block text-sm text-muted-foreground hover:text-primary transition-smooth"
              >
                Privacy Policy
              </a>
              <a
                href={import.meta.env.VITE_TERMS_CONDITIONS_URL}
                className="block text-sm text-muted-foreground hover:text-primary transition-smooth"
              >
                Terms & Conditions
              </a>
              <a
                href="/refund-policy"
                className="block text-sm text-muted-foreground hover:text-primary transition-smooth"
              >
                Refund & Cancellation Policy
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Company</h4>
            <div className="space-y-2">
              <a
                href="mailto:support@mirrordrive.xyz"
                className="block text-sm text-muted-foreground hover:text-primary transition-smooth"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span>support@mirrorvault.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              © 2025 Mirror Vault Drive. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
