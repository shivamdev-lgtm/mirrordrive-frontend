import {
  Github,
  MessageSquareQuote,
  Twitter,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import socialProofItems from "@/data/socialProof.json";

type SocialProofSource = "twitter" | "github" | "testimonial";

type SocialProofItem = {
  id: string;
  source: SocialProofSource;
  author: string;
  handle: string;
  role: string;
  body: string;
  meta: string;
};

const sourceConfig: Record<
  SocialProofSource,
  { label: string; icon: LucideIcon; className: string }
> = {
  twitter: {
    label: "Twitter",
    icon: Twitter,
    className: "bg-info-muted text-info",
  },
  github: {
    label: "GitHub",
    icon: Github,
    className: "bg-surface-3 text-foreground",
  },
  testimonial: {
    label: "User note",
    icon: MessageSquareQuote,
    className: "bg-primary/15 text-primary",
  },
};

export const SocialProofWall = () => {
  const items = socialProofItems as SocialProofItem[];

  return (
    <section className="relative overflow-hidden border-t border-border-subtle bg-surface-0">
      <div className="absolute inset-0 hero-radial-glow opacity-70" />
      <div className="absolute inset-0 bg-dot-pattern opacity-25" />

      <div className="container relative mx-auto px-4 py-16 sm:px-6">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold text-primary">
            Social proof
          </p>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Built around the way people actually move files.
          </h2>
          <p className="mt-4 text-text-secondary">
            A lightweight wall for tweets, GitHub notes, and customer feedback.
            The cards are powered by a JSON file, so real quotes can drop in as
            they arrive.
          </p>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-b from-transparent to-surface-0" />
          <div className="social-proof-fade max-h-[740px] columns-1 gap-4 overflow-hidden sm:columns-2 xl:columns-3">
            {items.map((item) => {
              const source = sourceConfig[item.source];
              const Icon = source.icon;

              return (
                <Card
                  key={item.id}
                  className="social-proof-card mb-4 break-inside-avoid overflow-hidden p-5 shadow-soft transition-smooth hover:-translate-y-0.5 hover:border-border-default"
                >
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-lg ${source.className}`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-text-tertiary">
                          {source.label}
                        </span>
                      </div>
                      <h3 className="mt-4 truncate text-sm font-semibold text-foreground">
                        {item.author}
                      </h3>
                      <p className="truncate text-xs text-text-tertiary">
                        {item.handle}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-border-subtle bg-surface-1 px-2.5 py-1 text-xs text-text-secondary">
                      {item.role}
                    </span>
                  </div>

                  <blockquote className="text-sm leading-6 text-text-secondary">
                    {item.body}
                  </blockquote>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-border-subtle pt-4 text-xs text-text-tertiary">
                    <span>{item.meta}</span>
                    <span>MirrorDrive</span>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
