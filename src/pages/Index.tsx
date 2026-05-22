import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { RazorpayOrderOptions, useRazorpay } from "react-razorpay";
import {
  ArrowRight,
  CheckCircle,
  Cloud,
  DatabaseZap,
  Download,
  FileArchive,
  FolderTree,
  Gauge,
  ShieldCheck,
} from "lucide-react";
import { HomeHeader } from "@/components/HomeHeader";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CircularSpinner } from "@/components/ui/circular-progress";
import { useToast } from "@/hooks/use-toast";
import { useCreateSubscription } from "@/api/useCreateSubscription";
import { useGetPlans } from "@/api/useGetPlans";
import { Plan } from "@/models/Plan";

const features = [
  {
    icon: Download,
    title: "Universal intake",
    description: "Direct URLs, magnet links, torrent files, and media URLs land in one queue.",
  },
  {
    icon: Cloud,
    title: "Drive delivery",
    description: "Completed mirrors are uploaded to Google Drive with share-ready links.",
  },
  {
    icon: FileArchive,
    title: "Archive controls",
    description: "Keep files as-is, extract supported archives, or compress folders into ZIPs.",
  },
  {
    icon: FolderTree,
    title: "Selective torrents",
    description: "Choose specific torrent files before starting the mirror job.",
  },
  {
    icon: Gauge,
    title: "Live progress",
    description: "Track status, speed, size, and ETA while the backend workers run.",
  },
  {
    icon: ShieldCheck,
    title: "Private workspace",
    description: "Auth0-backed accounts keep each user’s mirrors scoped to their dashboard.",
  },
];

const workflow = [
  "Submit a URL or torrent",
  "Workers mirror and process it",
  "Open the Drive link",
];

export const Index = () => {
  const { data: plansData, isLoading: isPlansLoading } = useGetPlans();
  const { loginWithRedirect, isAuthenticated, loginWithPopup, user } =
    useAuth0();
  const { mutateAsync, isPending: isRequestingPaymentLink } =
    useCreateSubscription();
  const { Razorpay, error: errorLoadingRazorpay } = useRazorpay();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const onClickGetStarted = async (plan: Plan) => {
    if (errorLoadingRazorpay) {
      toast({
        title: "Payment error",
        description: "Payment checkout could not be loaded. Please try again later.",
        variant: "destructive",
      });
      return;
    }

    setLoadingPlan(plan.id);

    try {
      if (!isAuthenticated) {
        await loginWithPopup();
      }

      if (plan.price === 0) {
        navigate("/dashboard");
        return;
      }

      const res = await mutateAsync(plan.id);
      const rzp = new Razorpay({
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        subscription_id: res.payment_request_id,
        prefill: {
          email: user?.email,
          name: user?.name,
        },
        name: "MirrorDrive",
        modal: {
          ondismiss: () => {
            toast({
              title: "Payment cancelled",
              description: "The subscription checkout was closed.",
              variant: "destructive",
            });
          },
        },
        handler: () => {
          toast({
            title: "Subscription active",
            description: "Your MirrorDrive workspace is ready.",
          });
          navigate("/dashboard");
        },
      } as Partial<RazorpayOrderOptions> as RazorpayOrderOptions);
      rzp.open();
    } catch {
      toast({
        title: "Something went wrong",
        description: "Please refresh the page or try again later.",
        variant: "destructive",
      });
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <HomeHeader />

      <main>
        <section className="relative overflow-hidden border-b border-border-subtle bg-surface-0">
          <div className="absolute inset-x-0 top-0 h-px bg-primary/50" />
          <div className="container mx-auto grid min-h-[calc(100svh-4rem)] items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
            <div className="max-w-3xl space-y-8">
              <Badge className="bg-primary/15 text-primary">
                Premium cloud mirroring
              </Badge>
              <div className="space-y-5">
                <h1 className="text-balance text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
                  MirrorDrive
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-text-secondary sm:text-xl">
                  Move files, torrents, and media links into Google Drive with a
                  focused dashboard built for live progress and clean handoff.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  size="lg"
                  onClick={() => {
                    if (isAuthenticated) {
                      navigate("/dashboard");
                      return;
                    }
                    loginWithRedirect();
                  }}
                >
                  Start mirroring
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <a href="#pricing">View plans</a>
                </Button>
              </div>
              <div className="grid max-w-2xl grid-cols-3 gap-3">
                {[
                  ["3", "input types"],
                  ["Live", "SSE updates"],
                  ["Drive", "final delivery"],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-xl border border-border-subtle bg-surface-1 p-4">
                    <div className="text-xl font-semibold tabular">{value}</div>
                    <div className="text-xs text-text-secondary">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-surface-1 p-4 shadow-soft">
              <div className="rounded-xl border border-border-subtle bg-surface-2 p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Worker queue
                    </p>
                    <p className="text-sm text-text-secondary">
                      Live mirror pipeline
                    </p>
                  </div>
                  <DatabaseZap className="h-5 w-5 text-primary" />
                </div>
                <div className="space-y-3">
                  {workflow.map((item, index) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl border border-border-subtle bg-surface-1 p-4"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
                        {index + 1}
                      </span>
                      <span className="text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="container mx-auto px-4 py-16 sm:px-6">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-3xl font-semibold">Built for repeated work</h2>
            <p className="mt-3 text-text-secondary">
              Dense controls, durable status, and enough polish to make long
              running transfers feel predictable.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="p-5 hover:border-border-default hover:bg-surface-3">
                <feature.icon className="mb-5 h-6 w-6 text-primary" />
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </section>

        <section id="workflow" className="border-y border-border-subtle bg-surface-1">
          <div className="container mx-auto px-4 py-16 sm:px-6">
            <div className="grid gap-4 lg:grid-cols-3">
              {workflow.map((item, index) => (
                <div key={item} className="rounded-xl border border-border-subtle bg-surface-2 p-5">
                  <p className="font-mono text-sm text-primary">0{index + 1}</p>
                  <h3 className="mt-3 text-xl font-semibold">{item}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="container mx-auto px-4 py-16 sm:px-6">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-3xl font-semibold">Plans</h2>
            <p className="mt-3 text-text-secondary">
              Pick the bandwidth tier that matches your transfer volume.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {isPlansLoading &&
              [0, 1, 2].map((item) => (
                <Card key={item} className="h-72 animate-pulse bg-surface-2" />
              ))}

            {!isPlansLoading &&
              plansData?.data.plans.map((plan) => (
                <Card
                  key={plan.id}
                  className={`relative flex min-h-72 flex-col p-0 ${
                    plan.is_popular ? "border-primary/60" : ""
                  }`}
                >
                  {plan.is_popular && (
                    <Badge className="absolute right-4 top-4 bg-primary/15 text-primary">
                      Popular
                    </Badge>
                  )}
                  <CardHeader>
                    <CardTitle>{plan.label}</CardTitle>
                    <CardDescription>
                      {plan.bandwidth_limit}GB monthly bandwidth
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col gap-5">
                    <div className="text-4xl font-semibold tabular">
                      ₹{plan.price / 100}
                      <span className="text-sm font-normal text-text-secondary">
                        /month
                      </span>
                    </div>
                    <div className="space-y-3">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-2 text-sm text-text-secondary">
                          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button
                      className="mt-auto w-full"
                      variant={plan.is_popular ? "default" : "secondary"}
                      disabled={isRequestingPaymentLink || loadingPlan === plan.id}
                      onClick={() => onClickGetStarted(plan)}
                    >
                      {isRequestingPaymentLink && loadingPlan === plan.id ? (
                        <CircularSpinner size={16} strokeWidth={2} />
                      ) : (
                        "Get started"
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
