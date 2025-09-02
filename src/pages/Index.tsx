import { HomeHeader } from "../components/HomeHeader";
import Home from "./Home";
import Dashboard from "./Dashboard";
import { useAuth0 } from "@auth0/auth0-react";

const Index = () => {
  // This would normally come from an authentication context/state
  const { isAuthenticated } = useAuth0();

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
