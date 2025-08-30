import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Crown, Download, Share2, Shield, Zap, Globe, ArrowRight, CheckCircle } from "lucide-react";
import heroBackground from "../assets/hero-bg.jpg";

const Home = () => {
  const features = [
    {
      icon: Download,
      title: "Universal Downloads",
      description: "Mirror files, torrents, and any yt-dlp supported websites with ease"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "High-speed servers ensure your downloads complete in record time"
    },
    {
      icon: Shield,
      title: "Bypass Restrictions",
      description: "Access geo-blocked content without VPNs through our global mirror network"
    },
    {
      icon: Share2,
      title: "Easy Sharing",
      description: "Share your mirrors with others and build a collaborative library"
    },
    {
      icon: Globe,
      title: "Google Drive Integration",
      description: "Seamlessly upload to your Google Drive for permanent storage"
    },
    {
      icon: CheckCircle,
      title: "Selective Downloads",
      description: "Choose specific files from torrents and configure extraction options"
    }
  ];

  const plans = [
    {
      name: "Free",
      price: "$0",
      bandwidth: "10 GB",
      features: ["Basic mirroring", "5 concurrent downloads", "Standard support"]
    },
    {
      name: "Pro",
      price: "$9.99",
      bandwidth: "500 GB", 
      features: ["Priority mirroring", "Unlimited downloads", "Archive extraction", "24/7 support"],
      popular: true
    },
    {
      name: "Enterprise",
      price: "$29.99",
      bandwidth: "2 TB",
      features: ["Dedicated servers", "API access", "Custom integrations", "Priority support"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Background */}
      <div 
        className="absolute inset-0 opacity-30 bg-cover bg-center bg-no-repeat"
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
            
            <h1 className="text-5xl lg:text-7xl font-bold gradient-primary bg-clip-text text-transparent leading-tight">
              Mirror. Download. Share.
            </h1>
            
            <p className="text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              The fastest way to mirror files, torrents, and media from anywhere on the internet directly to your Google Drive.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" variant="premium" className="text-lg px-8 py-6">
                Start Mirroring Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="ghost" className="text-lg px-8 py-6">
                View Demo
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
            <p className="text-xl text-muted-foreground">Everything you need for seamless file mirroring</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="glass border-glass-border hover:elevation transition-smooth">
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
        <section className="container mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Choose Your Plan</h2>
            <p className="text-xl text-muted-foreground">Flexible pricing for every need</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <Card key={index} className={`glass border-glass-border relative ${plan.popular ? 'ring-2 ring-primary glow' : ''}`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 gradient-primary">
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="text-4xl font-bold gradient-primary bg-clip-text text-transparent">
                    {plan.price}
                    <span className="text-sm text-muted-foreground">/month</span>
                  </div>
                  <CardDescription className="text-lg font-semibold text-primary">
                    {plan.bandwidth} bandwidth
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-primary mr-3" />
                      <span>{feature}</span>
                    </div>
                  ))}
                  <Button 
                    variant={plan.popular ? "premium" : "outline"} 
                    className="w-full mt-6"
                    size="lg"
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-6 py-20">
          <Card className="glass border-glass-border text-center p-12">
            <div className="max-w-2xl mx-auto space-y-6">
              <h2 className="text-4xl font-bold gradient-primary bg-clip-text text-transparent">
                Ready to Start Mirroring?
              </h2>
              <p className="text-xl text-muted-foreground">
                Join thousands of users who trust Mirror Vault for their file mirroring needs.
              </p>
              <Button size="lg" variant="premium" className="text-lg px-8 py-6">
                Create Free Account
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Home;