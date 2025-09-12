import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Mail, AlertCircle } from "lucide-react";
import heroBackground from "../assets/hero-bg.jpg";

export const RefundPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Background */}
      <div
        className="fixed inset-0 opacity-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />

      {/* Content */}
      <div className="relative z-10">
        <main className="container mx-auto px-6 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold gradient-primary bg-clip-text mb-4 p-2">
                Refund & Cancellation Policy
              </h1>
            </div>

            <div className="prose prose-lg max-w-none">
              <div className="bg-card rounded-lg p-8 border border-border space-y-8">
                <section>
                  <div className="flex items-center space-x-3 mb-6">
                    <AlertCircle className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-semibold text-foreground">
                      Refund Policy
                    </h2>
                  </div>

                  <div className="bg-muted/50 border border-muted rounded-lg p-6 mb-6">
                    <p className="text-lg font-medium text-foreground mb-2">
                      Refunds Available on specific conditions.
                    </p>
                    <p className="text-muted-foreground">
                      Currently, we do not offer refunds for our MirrorDrive
                      services. All purchases are final and non-refundable. Only
                      in some exceptional cases, such as (but not limited to) a
                      service outage exceeding 72 hours, may we consider a
                      refund on a case-by-case basis. The decision to issue a
                      refund in such cases is at our sole discretion. I hope you
                      understand this is to ensure the sustainability of our
                      service and to continue providing high-quality mirroring
                      solutions to all our users.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-6">
                    Customer Support
                  </h2>

                  <p className="text-muted-foreground mb-6">
                    While we don't provide refunds, we are committed to ensuring
                    your satisfaction with our service. If you are experiencing
                    issues or are dissatisfied with MirrorDrive, please don't
                    hesitate to reach out to our{" "}
                    <a href="mailto:support@mirrordrive.xyz">support team</a>.
                  </p>

                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
                    <div className="flex items-start space-x-3">
                      <Mail className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <h3 className="text-lg font-medium text-foreground mb-2">
                          Contact Support
                        </h3>
                        <p className="text-muted-foreground mb-3">
                          Our dedicated support team is here to help resolve any
                          concerns and will assist you to the best of our
                          ability.
                        </p>
                        <a
                          href="mailto:support@mirrordrive.xyz"
                          className="text-primary hover:text-primary/80 font-medium transition-smooth"
                        >
                          support@mirrordrive.xyz
                        </a>
                      </div>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-6">
                    What We Can Help With
                  </h2>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium text-foreground">
                        Technical Issues
                      </h3>
                      <ul className="text-muted-foreground space-y-2">
                        <li>• Mirror synchronization problems</li>
                        <li>• File transfer failures</li>
                        <li>• Performance optimization</li>
                        <li>• Account access issues</li>
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-medium text-foreground">
                        Service Guidance
                      </h3>
                      <ul className="text-muted-foreground space-y-2">
                        <li>• Best practices for mirroring</li>
                        <li>• Feature explanations</li>
                        <li>• Account configuration help</li>
                        <li>• Usage optimization tips</li>
                      </ul>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-6">
                    Service Cancellation
                  </h2>

                  <p className="text-muted-foreground mb-4">
                    You may cancel your subscription at any time through your
                    account dashboard or by contacting our support team. Upon
                    cancellation:
                  </p>

                  <ul className="text-muted-foreground space-y-2 ml-6">
                    <li>
                      • Your service will remain active until the end of your
                      current billing period
                    </li>
                    <li>
                      • No additional charges will be made after cancellation
                    </li>
                    <li>
                      • Your data will be retained for 7 days after service
                      termination
                    </li>
                    <li>
                      • You can reactivate your account within the retention
                      period
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-6">
                    Policy Updates
                  </h2>

                  <p className="text-muted-foreground">
                    We reserve the right to modify this refund and cancellation
                    policy at any time. Any changes will be posted on this page
                    with an updated revision date. Continued use of our services
                    after policy changes constitutes acceptance of the new
                    terms.
                  </p>
                </section>
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};
