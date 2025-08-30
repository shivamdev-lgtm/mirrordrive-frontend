import { useState } from "react";
import { HomeHeader } from "../components/HomeHeader";
import Home from "./Home";
import Dashboard from "./Dashboard";

const Index = () => {
  // This would normally come from an authentication context/state
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <HomeHeader />
        <Home />
      </div>
    );
  }

  return <Dashboard />;
};

export default Index;
