import { Crown } from "lucide-react";
import { Link } from "react-router-dom";

export const Logo = () => {
  return (
    <Link to="/" className="flex flex-col">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg gradient-primary glow">
          <Crown className="h-6 w-6 text-white" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-xl font-bold gradient-accent bg-clip-text pl-2">
            Mirror Drive
          </h1>
          <p className="text-xs text-muted-foreground">
            Premium Cloud Mirroring
          </p>
        </div>
      </div>
    </Link>
  );
};
