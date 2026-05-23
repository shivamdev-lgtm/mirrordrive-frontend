import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle,
  Clock3,
  Cloud,
  FileQuestion,
  LifeBuoy,
  Mail,
  MessageSquareText,
  RadioTower,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { HomeHeader } from "@/components/HomeHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const supportEmail = "support@mirrordrive.xyz";

const supportTopics = [
  "Download did not start",
  "Google Drive upload",
  "Account or login",
  "Billing or plan",
  "Feature request",
  "Something else",
];

const helpCards = [
  {
    title: "Download status",
    description:
      "Share the download name, source type, and the last visible status from your dashboard.",
    icon: RadioTower,
  },
  {
    title: "Drive delivery",
    description:
      "If a finished download has no Drive link, include the download ID and destination account.",
    icon: Cloud,
  },
  {
    title: "Account access",
    description:
      "For login issues, include your email and whether you signed in with Google or email.",
    icon: ShieldCheck,
  },
];

const supportChecklist = [
  "Download name or link",
  "Screenshot of the dashboard state",
  "Expected Google Drive destination",
  "Any error message shown on screen",
];

export const Support = () => {
  const { toast } = useToast();
  const [topic, setTopic] = useState(supportTopics[0]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const message = String(formData.get("message") ?? "");
    const downloadId = String(formData.get("downloadId") ?? "");

    const subject = encodeURIComponent(`MirrorDrive support: ${topic}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Topic: ${topic}`,
        downloadId ? `Download ID or URL: ${downloadId}` : "",
        "",
        "Message:",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    );

    window.location.href = `mailto:${supportEmail}?subject=${subject}&body=${body}`;
    toast({
      title: "Support email prepared",
      description: "Your email app should open with the details filled in.",
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <HomeHeader />

      <main>
        <section className="relative overflow-hidden border-b border-border-subtle bg-surface-0">
          <div className="absolute inset-0 hero-radial-glow" />
          <div className="absolute inset-0 bg-grid-pattern opacity-30 masked-fade" />

          <div className="container relative mx-auto px-4 py-14 sm:px-6 lg:py-16">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div className="max-w-3xl">
                <Badge className="mb-6 bg-primary/15 text-primary">
                  Support center
                </Badge>
                <h1 className="max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                  Get help with downloads, Drive delivery, and account access.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-text-secondary">
                  Tell us what happened, where the download stopped, and what
                  you expected to see. The more context you include, the faster
                  we can trace it.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg">
                    <a href={`mailto:${supportEmail}`}>
                      Email support
                      <Mail className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="secondary">
                    <Link to="/dashboard">
                      Open dashboard
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="rounded-3xl border border-border-subtle bg-surface-2/90 p-4 shadow-soft enterprise-ring">
                <div className="rounded-2xl border border-border-subtle bg-surface-1 p-4 sm:p-5">
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-primary">
                        Contact form
                      </p>
                      <h2 className="mt-1 text-2xl font-semibold">
                        Send the details
                      </h2>
                    </div>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                      <LifeBuoy className="h-5 w-5" />
                    </div>
                  </div>

                  <form className="grid gap-4" onSubmit={handleSubmit}>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" name="name" required placeholder="Your name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Topic</Label>
                        <Select value={topic} onValueChange={setTopic}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select topic" />
                          </SelectTrigger>
                          <SelectContent>
                            {supportTopics.map((item) => (
                              <SelectItem key={item} value={item}>
                                {item}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="downloadId">Download ID or URL</Label>
                        <Input
                          id="downloadId"
                          name="downloadId"
                          placeholder="Optional"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">What happened?</Label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        className="min-h-36 rounded-lg border-border-default bg-surface-1 text-foreground transition-smooth placeholder:text-text-tertiary focus-visible:ring-primary/20"
                        placeholder="Include the download state, any error message, and what you expected to happen."
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      Prepare support email
                      <MessageSquareText className="h-4 w-4" />
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border-subtle bg-surface-1">
          <div className="container mx-auto px-4 py-12 sm:px-6">
            <div className="grid gap-4 md:grid-cols-3">
              {helpCards.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border-subtle bg-surface-2 p-5 shadow-soft"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-text-secondary">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="mb-3 text-sm font-semibold text-primary">
                Faster support
              </p>
              <h2 className="text-3xl font-semibold sm:text-4xl">
                Include the details that help us trace your download.
              </h2>
              <p className="mt-4 text-text-secondary">
                A clear request usually needs the download source, visible
                status, Drive destination, and the account email.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {supportChecklist.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-border-subtle bg-surface-2 p-4"
                >
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border-subtle bg-surface-1">
          <div className="container mx-auto grid gap-4 px-4 py-10 sm:px-6 md:grid-cols-3">
            {[
              {
                label: "Typical reply",
                value: "Within 1 business day",
                icon: Clock3,
              },
              {
                label: "Best for",
                value: "Downloads and Drive links",
                icon: Sparkles,
              },
              {
                label: "Need context",
                value: "Share status and source",
                icon: FileQuestion,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-border-subtle bg-surface-2 p-5"
              >
                <item.icon className="mb-5 h-5 w-5 text-primary" />
                <p className="text-sm text-text-tertiary">{item.label}</p>
                <p className="mt-2 text-xl font-semibold">{item.value}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
