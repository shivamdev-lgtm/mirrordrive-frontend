import { AlertCircle, Mail } from "lucide-react";
import { Footer } from "@/components/Footer";
import { HomeHeader } from "@/components/HomeHeader";
import { Card } from "@/components/ui/card";

export const RefundPolicy = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <HomeHeader />
      <main className="container mx-auto px-4 py-12 sm:px-6">
        <article className="mx-auto max-w-3xl space-y-8">
          <div>
            <p className="text-sm font-medium text-primary">Policy</p>
            <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">
              Refund & Cancellation Policy
            </h1>
          </div>

          <Card className="space-y-8 p-6 sm:p-8">
            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <AlertCircle className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold">Refund Policy</h2>
              </div>
              <div className="rounded-xl border border-border-subtle bg-surface-1 p-5">
                <p className="font-medium">Refunds are conditional.</p>
                <p className="mt-3 text-text-secondary">
                  We do not generally offer refunds for MirrorDrive services.
                  Purchases are final and non-refundable. In exceptional cases,
                  such as a service outage exceeding 72 hours, we may consider a
                  refund on a case-by-case basis at our sole discretion.
                </p>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold">Customer Support</h2>
              <p className="text-text-secondary">
                If you are experiencing issues with MirrorDrive, contact support
                and we will assist with service-related concerns.
              </p>
              <a
                href="mailto:support@mirrordrive.xyz"
                className="inline-flex items-center gap-2 rounded-lg bg-primary/15 px-3 py-2 text-sm font-medium text-primary transition-smooth hover:bg-primary/20"
              >
                <Mail className="h-4 w-4" />
                support@mirrordrive.xyz
              </a>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold">Service Cancellation</h2>
              <p className="text-text-secondary">
                You may cancel your subscription at any time through account
                support. Service remains active until the end of the current
                billing period, and no additional charges are made after
                cancellation.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold">Policy Updates</h2>
              <p className="text-text-secondary">
                We may modify this policy at any time. Changes will be posted on
                this page with an updated revision date.
              </p>
            </section>
          </Card>
        </article>
      </main>
      <Footer />
    </div>
  );
};
