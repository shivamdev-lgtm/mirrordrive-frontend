import { Header } from "../components/Header";
import { BandwidthMeter } from "../components/BandwidthMeter";
import { MirrorForm } from "../components/MirrorForm";
import { MirrorGrid } from "../components/MirrorGrid";
import heroBackground from "../assets/hero-bg.jpg";
import { TaskStatus } from "@/models/Mirror";
import { useAuth0 } from "@auth0/auth0-react";
import { useEffect } from "react";
import { CircularSpinner } from "@/components/ui/circular-progress";

export const Dashboard = () => {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      loginWithRedirect();
    }
  }, [isLoading, isAuthenticated, loginWithRedirect]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Background */}
      <div
        className="fixed inset-0 opacity-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />

      {/* Content */}
      <div className="relative z-10">
        <Header />

        {isLoading || !isAuthenticated ? (
          <div className="flex items-center justify-center h-[80vh]">
            <CircularSpinner />
          </div>
        ) : (
          <main className="container mx-auto px-6 py-8 space-y-8">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 flex flex-col gap-12">
                <BandwidthMeter used={0} total={100000000000} />
                <MirrorGrid
                  caption="Ongoing Mirrors"
                  status={[
                    TaskStatus.Downloading,
                    TaskStatus.Uploading,
                    TaskStatus.Extracting,
                    TaskStatus.Archiving,
                  ]}
                />
                <MirrorGrid
                  caption="Recent Mirrors"
                  status={[TaskStatus.Completed, TaskStatus.Failed]}
                  visibleIfEmpty={true}
                />
              </div>
              <MirrorForm />
            </div>
          </main>
        )}
      </div>
    </div>
  );
};
