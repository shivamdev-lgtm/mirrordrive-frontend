import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { RazorpayOrderOptions, useRazorpay } from "react-razorpay";
import {
  ArrowRight,
  CheckCircle,
  Cloud,
  LockKeyhole,
  RadioTower,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { HomeHeader } from "@/components/HomeHeader";
import { Footer } from "@/components/Footer";
import { HeroConsolePreview } from "@/components/landing/HeroConsolePreview";
import { ProductConsolePreview } from "@/components/landing/ProductConsolePreview";
import { WorkflowPipeline } from "@/components/landing/WorkflowPipeline";
import { CapabilityMatrix } from "@/components/landing/CapabilityMatrix";
import { UseCaseGrid } from "@/components/landing/UseCaseGrid";
import { SocialProofWall } from "@/components/landing/SocialProofWall";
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
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useCreateSubscription } from "@/api/useCreateSubscription";
import { useGetPlans } from "@/api/useGetPlans";
import { Plan } from "@/models/Plan";
import darkLogo from "@/assets/Dark_Mode.png";
import lightLogo from "@/assets/Light_Mode.png";

const heroBadges = [
  "Links, torrents & videos",
  "Real-time progress",
  "Google Drive delivery",
  "Zip & extract options",
];

const workspaceSignals = [
  {
    icon: LockKeyhole,
    title: "Private & secure",
    description:
      "Your account is secured with industry-standard login. Only you can see your downloads.",
  },
  {
    icon: ShieldCheck,
    title: "Your data stays yours",
    description:
      "Download history, active transfers, and Drive links are tied to your account only.",
  },
  {
    icon: Cloud,
    title: "Google Drive delivery",
    description:
      "When a download finishes, your Google Drive link appears on the details page.",
  },
];

const PlanCardSkeleton = () => (
  <Card className="relative flex min-h-80 flex-col overflow-hidden p-0">
    <div className="absolute inset-x-0 top-0 h-1 bg-primary/30" />
    <CardHeader>
      <Skeleton className="h-6 w-32" />
      <Skeleton className="mt-3 h-4 w-44" />
    </CardHeader>
    <CardContent className="flex flex-1 flex-col gap-5">
      <Skeleton className="h-11 w-36" />
      <div className="space-y-3">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="flex items-start gap-2">
            <Skeleton className="mt-0.5 h-4 w-4 rounded-full" />
            <Skeleton className="h-4 flex-1" />
          </div>
        ))}
      </div>
      <Skeleton className="mt-auto h-10 w-full rounded-md" />
    </CardContent>
  </Card>
);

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
        description:
          "Payment checkout could not be loaded. Please try again later.",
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
            description: "Your MirrorDrive account is ready.",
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

  const startPrimaryFlow = () => {
    if (isAuthenticated) {
      navigate("/dashboard");
      return;
    }

    loginWithRedirect();
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <HomeHeader />

      <main>
        <section className="relative overflow-hidden border-b border-border-subtle bg-surface-0">
          <div className="absolute inset-0 hero-radial-glow" />
          <div className="absolute inset-0 bg-grid-pattern opacity-30 masked-fade" />
          <div className="container relative mx-auto px-4 pb-16 pt-14 sm:px-6 lg:pb-20 lg:pt-16">
            <div className="mx-auto max-w-5xl text-center">
              <Badge className="mb-6 bg-primary/15 text-primary">
                Cloud downloads, delivered to your Drive
              </Badge>
              <h1
                className="mx-auto flex max-w-4xl justify-center"
                aria-label="MirrorDrive"
              >
                <img
                  src={darkLogo}
                  alt=""
                  aria-hidden="true"
                  className="block h-auto w-full max-w-[22rem] drop-shadow-[0_18px_42px_hsl(var(--primary)/0.12)] dark:hidden sm:max-w-[32rem] lg:max-w-[38rem]"
                />
                <img
                  src={lightLogo}
                  alt=""
                  aria-hidden="true"
                  className="hidden h-auto w-full max-w-[22rem] drop-shadow-[0_18px_42px_hsl(var(--primary)/0.18)] dark:block sm:max-w-[32rem] lg:max-w-[38rem]"
                />
              </h1>
              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-text-secondary sm:text-xl">
                Download files, torrents, and videos straight to your Google
                Drive with live progress tracking.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button size="lg" onClick={startPrimaryFlow}>
                  Start downloading
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <a href="#workflow">View workflow</a>
                </Button>
              </div>

              <div className="mx-auto mt-7 flex max-w-4xl flex-wrap justify-center gap-2">
                {heroBadges.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border-subtle bg-surface-2/75 px-3 py-1.5 text-xs font-medium text-text-secondary shadow-soft"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-12">
              <HeroConsolePreview />
            </div>
          </div>
        </section>

        <ProductConsolePreview />

        <WorkflowPipeline />

        <CapabilityMatrix />

        <section className="relative overflow-hidden border-y border-border-subtle bg-surface-0">
          <div className="absolute inset-0 bg-dot-pattern opacity-30" />
          <div className="container relative mx-auto px-4 py-16 sm:px-6">
            <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
              <div>
                <p className="mb-3 text-sm font-semibold text-primary">
                  Security & privacy
                </p>
                <h2 className="text-3xl font-semibold sm:text-4xl">
                  Built for privacy. Transparent about every step.
                </h2>
                <p className="mt-4 text-text-secondary">
                  Your files, your account, your history. We show you exactly
                  what's happening at every stage.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {workspaceSignals.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-3xl border border-border-subtle bg-surface-2 p-5 shadow-soft"
                  >
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm text-text-secondary">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <UseCaseGrid />

        <section id="pricing" className="container mx-auto px-4 py-16 sm:px-6">
          <div className="mb-8 grid gap-4 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
            <div>
              <p className="mb-3 text-sm font-semibold text-primary">Pricing</p>
              <h2 className="text-3xl font-semibold sm:text-4xl">
                Simple pricing. Pick a plan that fits.
              </h2>
            </div>
            <p className="max-w-2xl text-text-secondary lg:ml-auto">
              Choose a plan based on how much you need to download each month.
              Need more? Contact us.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {isPlansLoading &&
              [0, 1].map((item) => (
                <PlanCardSkeleton key={item} />
              ))}

            {!isPlansLoading &&
              plansData?.data.plans.map((plan) => (
                <Card
                  key={plan.id}
                  className={`relative flex min-h-80 flex-col overflow-hidden p-0 ${
                    plan.is_popular ? "border-primary/60" : ""
                  }`}
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-primary/80" />
                  {plan.is_popular && (
                    <Badge className="absolute right-4 top-4 bg-primary/15 text-primary">
                      Popular
                    </Badge>
                  )}
                  <CardHeader>
                    <CardTitle>{plan.label}</CardTitle>
                    <CardDescription>
                      {plan.bandwidth_limit} GB per month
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
                        <div
                          key={feature}
                          className="flex items-start gap-2 text-sm text-text-secondary"
                        >
                          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button
                      className="mt-auto w-full"
                      variant={plan.is_popular ? "default" : "secondary"}
                      disabled={
                        isRequestingPaymentLink || loadingPlan === plan.id
                      }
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

            {!isPlansLoading && (
              <Card className="relative min-h-80 overflow-hidden border-primary/25 bg-surface-2 p-0">
                <div className="absolute inset-0 hero-radial-glow opacity-60" />
                <CardHeader className="relative">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                    <RadioTower className="h-5 w-5" />
                  </div>
                  <CardTitle>Need more?</CardTitle>
                  <CardDescription>
                    For larger download needs, reach out and we'll set up a
                    custom plan.
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative flex flex-col gap-5">
                  <div className="space-y-3 text-sm text-text-secondary">
                    {[
                      "Custom download limits",
                      "Team setup assistance",
                      "Google Drive setup help",
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-2">
                        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                  <Button asChild className="mt-auto w-full">
                    <a href="mailto:support@mirrordrive.xyz">
                      Contact support
                    </a>
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </section>

        <SocialProofWall />
      </main>

      <Footer />
    </div>
  );
};
