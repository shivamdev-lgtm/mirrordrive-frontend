import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Crown,
  Download,
  Share2,
  Shield,
  Zap,
  Globe,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import heroBackground from "../assets/hero-bg.jpg";
import { HomeHeader } from "@/components/HomeHeader";
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { useGetPlans } from "@/api/useGetPlans";
import { Plan } from "@/models/Plan";
import { useCreateSubscription } from "@/api/useCreateSubscription";
import { RazorpayOrderOptions, useRazorpay } from "react-razorpay";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { CircularSpinner } from "@/components/ui/circular-progress";

const features: {
  icon: typeof Download;
  title: string;
  description: string;
}[] = [
  {
    icon: Download,
    title: "Universal Downloads",
    description:
      "Mirror files, torrents, and any yt-dlp supported websites with ease",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "High-speed servers ensure your downloads complete in record time",
  },
  {
    icon: Shield,
    title: "Bypass Restrictions",
    description:
      "Access geo-blocked content without VPNs through our global mirror network",
  },
  {
    icon: Share2,
    title: "Archive and Extract",
    description:
      "Archive multiple files and extract archives automatically after download",
  },
  {
    icon: Globe,
    title: "Google Drive Integration",
    description:
      "Seamlessly upload to Google Drive for lightening fast downloads",
  },
  {
    icon: CheckCircle,
    title: "Selective Downloads",
    description:
      "Choose specific files from torrents and configure extraction options",
  },
];

export const Index = () => {
  const { data: plansData, isLoading: isPlansLoading } = useGetPlans();

  const { loginWithRedirect, isAuthenticated, loginWithPopup, user } =
    useAuth0();
  const { mutateAsync, isPending: isRequestingPaymentLink } =
    useCreateSubscription();
  const navigate = useNavigate();
  const { Razorpay, error: errorLoadingRazorpay } = useRazorpay();
  const { toast } = useToast();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const onClickGetStarted = async (plan: Plan) => {
    if (errorLoadingRazorpay) {
      toast({
        title: "Payment Error",
        description:
          "Something went wrong. Please try refreshing the page or come back later.",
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
          ondismiss: function () {
            toast({
              title: "Payment Cancelled",
              description: "You can try subscribing again anytime.",
              variant: "destructive",
            });
          },
        },
        handler: function () {
          toast({
            title: "Subscription Successful",
            description: "Welcome to Mirror Vault Premium!",
          });
          navigate("/dashboard");
        },
      } as Partial<RazorpayOrderOptions> as RazorpayOrderOptions);
      rzp.open();
    } catch {
      toast({
        title: "Error",
        description:
          "Something went wrong. Please try refreshing the page or come back later.",
        variant: "destructive",
      });
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <HomeHeader />

      {/* Hero Background */}
      <div
        className="fixed inset-0 opacity-30 bg-cover bg-center bg-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="container mx-auto px-6 py-20 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <Badge variant="secondary" className="text-sm px-4 py-2">
              <Crown className="w-4 h-4 mr-2" />
              Premium Cloud Mirroring Service
            </Badge>

            <h1 className="text-5xl lg:text-7xl font-bold bg-clip-text leading-tight">
              Mirror. Download. Share.
            </h1>

            <p className="text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              The fastest way to mirror files, torrents, and media from anywhere
              on the internet directly to your Google Drive.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                variant="premium"
                className="text-lg px-8 py-6"
                onClick={() => {
                  if (isAuthenticated) {
                    navigate("/dashboard");
                    return;
                  }

                  loginWithRedirect();
                }}
              >
                Start Mirroring Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-6 py-20" id="features">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
            <p className="text-xl text-muted-foreground">
              Everything you need for seamless file mirroring
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="glass border-glass-border hover:elevation transition-smooth"
              >
                <CardHeader>
                  <feature.icon className="w-12 h-12 text-primary mb-4" />
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section className="container mx-auto px-6 py-16" id="pricing">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Choose Your Plan</h2>
            <p className="text-xl text-muted-foreground">
              Flexible pricing for every need
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {isPlansLoading && (
              <>
                <Card className="glass border-glass-border animate-pulse h-64" />
                <Card className="glass border-glass-border animate-pulse h-64" />
                <Card className="glass border-glass-border animate-pulse h-64" />
              </>
            )}
            {!isPlansLoading &&
              plansData?.data.plans.map((plan, index) => (
                <Card
                  key={index}
                  className={`glass border-glass-border relative flex flex-col ${
                    plan.is_popular ? "ring-2 ring-primary glow" : ""
                  }`}
                >
                  {plan.is_popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 gradient-primary">
                      Most Popular
                    </Badge>
                  )}
                  <CardHeader className="text-center">
                    <CardTitle className="text-2xl">{plan.label}</CardTitle>
                    <div className="text-4xl font-bold gradient-primary bg-clip-text">
                      ₹{plan.price / 100}
                      <span className="text-sm text-muted-foreground">
                        /month
                      </span>
                    </div>
                    <CardDescription className="text-lg font-semibold text-primary">
                      {plan.bandwidth_limit}GB/month bandwidth
                    </CardDescription>
                  </CardHeader>

                  {/* Make CardContent grow and push button down */}
                  <CardContent className="flex flex-col gap-4 flex-1">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-primary mr-3" />
                        <span>{feature}</span>
                      </div>
                    ))}

                    {/* mt-auto pushes this button to bottom */}
                    <Button
                      variant={plan.is_popular ? "premium" : "outline"}
                      className="w-full mt-auto"
                      size="lg"
                      disabled={
                        isRequestingPaymentLink || loadingPlan === plan.id
                      }
                      onClick={() => onClickGetStarted(plan)}
                    >
                      {isRequestingPaymentLink && loadingPlan === plan.id ? (
                        <CircularSpinner size={16} strokeWidth={2} />
                      ) : (
                        "Get Started"
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 sm:px-6 py-4 sm:py-20">
          <Card className="glass border-glass-border text-center p-6 sm:p-12">
            <div className="max-w-2xl mx-auto space-y-6">
              <h2 className="text-2xl sm:text-4xl font-bold bg-clip-text">
                Ready to Start Mirroring?
              </h2>
              <p className="text-base sm:text-xl text-muted-foreground">
                Join thousands of users who trust Mirror Vault for their file
                mirroring needs.
              </p>
              <Button
                size="lg"
                variant="premium"
                className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6"
                onClick={() => loginWithRedirect()}
              >
                Create Free Account
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </div>
          </Card>
        </section>
      </div>
      <Footer />
    </div>
  );
};
