import { Header } from "../components/Header";
import { BandwidthMeter } from "../components/BandwidthMeter";
import { MirrorForm } from "../components/MirrorForm";
import { MirrorGrid } from "../components/MirrorGrid";
import heroBackground from "../assets/hero-bg.jpg";
import { TaskStatus } from "@/models/Mirror";
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export const Dashboard = () => {
  const { isAuthenticated, isLoading } = useAuth0();
  const navigation = useNavigate();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigation("/");
    }
  }, [isLoading, isAuthenticated, navigation]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Background */}
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />

      {/* Content */}
      <div className="relative z-10">
        <Header />

        <main className="container mx-auto px-6 py-8 space-y-8">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 flex flex-col gap-12">
              <BandwidthMeter used={45000000000} total={100000000000} />
              <MirrorGrid
                caption="Ongoing Mirrors"
                filters={[
                  TaskStatus.Downloading,
                  TaskStatus.Uploading,
                  TaskStatus.Extracting,
                  TaskStatus.Archiving,
                ]}
              />
              <MirrorGrid
                caption="Recent Mirrors"
                filters={[TaskStatus.Completed, TaskStatus.Failed]}
                visibleIfEmpty={true}
              />
            </div>
            <MirrorForm />
          </div>
        </main>
      </div>
    </div>
  );
};
