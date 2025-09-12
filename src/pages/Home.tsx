import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Crown, Download, Share2, Shield, Zap, Globe, ArrowRight, CheckCircle, Play, FileVideo, FileText, Archive, ExternalLink } from "lucide-react";
import heroBackground from "../assets/hero-bg.jpg";
import { Footer } from "@/components/Footer";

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

        {/* Demo Section */}
        <section className="container mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">See It In Action</h2>
            <p className="text-xl text-muted-foreground">Watch how easy it is to mirror any content</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Demo Video/Preview */}
            <Card className="glass border-glass-border overflow-hidden group">
              <div className="relative bg-gradient-to-br from-primary/20 to-primary-glow/20 aspect-video flex items-center justify-center">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-smooth" />
                <Button size="lg" variant="premium" className="relative z-10 scale-110 hover:scale-125 transition-bounce">
                  <Play className="w-6 h-6 mr-2" />
                  Watch Demo
                </Button>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-black/60 backdrop-blur-sm rounded-lg p-3">
                    <div className="flex items-center justify-between text-white text-sm mb-2">
                      <span>Mirroring: ubuntu-22.04.torrent</span>
                      <span>87%</span>
                    </div>
                    <Progress value={87} className="h-2" />
                  </div>
                </div>
              </div>
            </Card>
            
            {/* Live Mirror Examples */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold mb-6">Live Mirror Examples</h3>
              
              {/* Example Mirror Items */}
              {[
                {
                  name: "Ubuntu 22.04 LTS Desktop",
                  size: "4.7 GB",
                  type: "torrent",
                  icon: Archive,
                  progress: 100,
                  status: "completed"
                },
                {
                  name: "Documentary: Planet Earth II",
                  size: "15.2 GB",
                  type: "youtube",
                  icon: FileVideo,
                  progress: 73,
                  status: "downloading"
                },
                {
                  name: "Research Papers Collection",
                  size: "892 MB",
                  type: "direct",
                  icon: FileText,
                  progress: 100,
                  status: "completed"
                }
              ].map((item, index) => (
                <Card key={index} className="glass border-glass-border p-4 hover:elevation transition-smooth">
                  <div className="flex items-center space-x-4">
                    <div className={`p-2 rounded-lg ${item.status === 'completed' ? 'bg-success/20 text-success' : 'bg-primary/20 text-primary'}`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{item.name}</h4>
                      <div className="flex items-center space-x-4 mt-2">
                        <div className="flex-1">
                          <Progress 
                            value={item.progress} 
                            className={`h-2 ${item.status === 'completed' ? '[&>div]:bg-success' : ''}`}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground">{item.size}</span>
                        <Badge variant={item.status === 'completed' ? 'secondary' : 'outline'} className="text-xs">
                          {item.status === 'completed' ? 'Ready' : `${item.progress}%`}
                        </Badge>
                      </div>
                    </div>
                    {item.status === 'completed' && (
                      <Button size="sm" variant="outline">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
              
              <Card className="glass border-primary/30 bg-primary/5 p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold gradient-primary bg-clip-text text-transparent mb-1">
                    247.3 GB
                  </div>
                  <p className="text-sm text-muted-foreground">Successfully mirrored this month</p>
                </div>
              </Card>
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
      
      <Footer />
    </div>
  );
};

export default Home;