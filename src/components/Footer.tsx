import { Crown, Mail, Phone, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-card/50 backdrop-blur-sm border-t border-border mt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 gradient-primary rounded-lg glow">
                <Crown className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold gradient-primary bg-clip-text text-transparent">
                  Mirror Vault
                </h3>
                <p className="text-xs text-muted-foreground">Premium Cloud Mirroring</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              The most reliable and fastest cloud mirroring service for all your file transfer needs.
            </p>
          </div>

          {/* Legal Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Legal</h4>
            <div className="space-y-2">
              <a href="/privacy-policy" className="block text-sm text-muted-foreground hover:text-primary transition-smooth">
                Privacy Policy
              </a>
              <a href="/terms-conditions" className="block text-sm text-muted-foreground hover:text-primary transition-smooth">
                Terms & Conditions
              </a>
              <a href="/refund-policy" className="block text-sm text-muted-foreground hover:text-primary transition-smooth">
                Refund & Cancellation Policy
              </a>
              <a href="/cookie-policy" className="block text-sm text-muted-foreground hover:text-primary transition-smooth">
                Cookie Policy
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Company</h4>
            <div className="space-y-2">
              <a href="/about-us" className="block text-sm text-muted-foreground hover:text-primary transition-smooth">
                About Us
              </a>
              <a href="/contact" className="block text-sm text-muted-foreground hover:text-primary transition-smooth">
                Contact Us
              </a>
              <a href="/careers" className="block text-sm text-muted-foreground hover:text-primary transition-smooth">
                Careers
              </a>
              <a href="/blog" className="block text-sm text-muted-foreground hover:text-primary transition-smooth">
                Blog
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
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              © 2024 Mirror Vault Drive. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <a href="/status" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                Service Status
              </a>
              <a href="/api-docs" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                API Documentation
              </a>
              <a href="/help" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                Help Center
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};