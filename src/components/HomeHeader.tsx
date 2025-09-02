import { Button } from "@/components/ui/button";
import { Crown, LogIn, UserPlus } from "lucide-react";

export const HomeHeader = () => {
  return (
    <header className="sticky top-0 z-50 glass backdrop-blur-xl border-b border-glass-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="p-2 gradient-primary rounded-lg glow">
              <Crown className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-primary bg-clip-text text-transparent">
                Mirror Vault
              </h1>
              <p className="text-xs text-muted-foreground">Premium Cloud Mirroring</p>
            </div>
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-foreground hover:text-primary transition-smooth">
              Features
            </a>
            <a href="#pricing" className="text-foreground hover:text-primary transition-smooth">
              Pricing
            </a>
            <a href="#support" className="text-foreground hover:text-primary transition-smooth">
              Support
            </a>
          </nav>
          
          {/* Auth Buttons */}
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm">
              <LogIn className="w-4 h-4 mr-2" />
              Login
            </Button>
            <Button variant="premium" size="sm">
              <UserPlus className="w-4 h-4 mr-2" />
              Register
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};