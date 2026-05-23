import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle,
  Cloud,
  Download,
  Eye,
  FileArchive,
  Link2,
  LockKeyhole,
  RadioTower,
  ShieldCheck,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { HomeHeader } from "@/components/HomeHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import darkLogo from "@/assets/Dark_Mode.png";
import lightLogo from "@/assets/Light_Mode.png";

const mirrorSteps = [
  {
    title: "Paste a source",
    description:
      "Add a direct download link, torrent, magnet link, or media URL.",
    icon: Link2,
  },
  {
    title: "We download it remotely",
    description:
      "MirrorDrive handles the download in the cloud, so your laptop can sleep.",
    icon: Download,
  },
  {
    title: "Open it in Drive",
    description:
      "When it finishes, the file is saved to Google Drive and linked from your account.",
    icon: Cloud,
  },
];

const principles = [
  {
    title: "Plain progress",
    description: "See download speed, percent complete, and status in one place.",
    icon: RadioTower,
  },
  {
    title: "Private by default",
    description: "Your downloads and Drive links stay tied to your signed-in account.",
    icon: LockKeyhole,
  },
  {
    title: "Useful after download",
    description: "Keep files as-is, extract archives, or compress output into ZIP.",
    icon: FileArchive,
  },
  {
    title: "Honest visibility",
    description: "Finished, active, and attention-needed downloads are easy to spot.",
    icon: Eye,
  },
];

const useCases = [
  "Saving public datasets to Drive",
  "Moving long videos without local downloads",
  "Choosing specific files from a torrent",
  "Packaging completed downloads for sharing",
];

const flowSummary = [
  {
    label: "Source types",
    value: "Links, torrents, media",
    icon: Link2,
  },
  {
    label: "Destination",
    value: "Google Drive",
    icon: Cloud,
  },
  {
    label: "Status",
    value: "Live progress",
    icon: RadioTower,
  },
];

export const About = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <HomeHeader />
      <main>
        <section className="relative overflow-hidden border-b border-border-subtle bg-surface-0">
          <div className="absolute inset-0 hero-radial-glow" />
          <div className="absolute inset-0 bg-grid-pattern opacity-30 masked-fade" />
          <div className="container relative mx-auto px-4 py-14 sm:px-6 lg:py-16">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div className="max-w-3xl">
                <Badge className="mb-6 bg-primary/15 text-primary">
                  About MirrorDrive
                </Badge>
                <div className="mb-6 max-w-xs sm:max-w-sm">
                  <img
                    src={darkLogo}
                    alt="MirrorDrive"
                    className="block h-auto w-full dark:hidden"
                  />
                  <img
                    src={lightLogo}
                    alt="MirrorDrive"
                    className="hidden h-auto w-full dark:block"
                  />
                </div>
                <h1 className="max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                  Cloud mirroring that saves downloads to your Google Drive.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-text-secondary">
                  Mirroring means copying a file from its original source into
                  your own cloud storage. MirrorDrive makes that simple: paste a
                  link, track the download, and open the finished file from
                  Google Drive.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg">
                    <Link to="/dashboard#create-mirror">
                      Start downloading
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="secondary">
                    <Link to="/#workflow">See how it works</Link>
                  </Button>
                </div>
              </div>

              <div className="rounded-3xl border border-border-subtle bg-surface-2/90 p-4 shadow-soft enterprise-ring">
                <div className="rounded-2xl border border-border-subtle bg-surface-1 p-4">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-primary">
                        What happens
                      </p>
                      <h2 className="mt-1 text-xl font-semibold">
                        From link to Drive file
                      </h2>
                    </div>
                    <ShieldCheck className="h-5 w-5 text-success" />
                  </div>
                  <div className="space-y-3">
                    {mirrorSteps.map((step, index) => (
                      <div
                        key={step.title}
                        className="relative overflow-hidden rounded-2xl border border-border-subtle bg-surface-2 p-4 pr-16"
                      >
                        <p className="absolute right-4 top-3 font-mono text-3xl font-semibold leading-none text-primary/25 tabular">
                          0{index + 1}
                        </p>
                        <div className="flex flex-col gap-3 sm:flex-row">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                            <step.icon className="h-5 w-5" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-semibold">{step.title}</h3>
                            <p className="mt-1 text-sm text-text-secondary">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border-subtle bg-surface-1">
          <div className="container mx-auto px-4 py-10 sm:px-6">
            <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
              {flowSummary.map((item, index) => (
                <div key={item.label} className="contents">
                  <div className="relative z-10 rounded-2xl border border-border-subtle bg-surface-2 p-5 shadow-soft">
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <p className="text-sm text-text-tertiary">{item.label}</p>
                    <p className="mt-2 text-2xl font-semibold leading-tight">
                      {item.value}
                    </p>
                  </div>
                  {index < flowSummary.length - 1 && (
                    <div className="flex h-10 items-center justify-center md:h-auto md:min-w-14">
                      <div className="relative h-full w-px bg-gradient-to-b from-primary/20 via-primary/80 to-primary/20 md:h-px md:w-full md:bg-gradient-to-r">
                        <div className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary/30 bg-surface-1 text-primary shadow-soft">
                          <ArrowDown className="h-4 w-4 md:hidden" />
                          <ArrowRight className="hidden h-4 w-4 md:block" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16 sm:px-6">
          <div className="mb-8 grid gap-4 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <div>
              <p className="mb-3 text-sm font-semibold text-primary">
                Product values
              </p>
              <h2 className="text-3xl font-semibold sm:text-4xl">
                Built for people who need downloads to finish without babysitting them.
              </h2>
            </div>
            <p className="max-w-2xl text-text-secondary lg:ml-auto">
              MirrorDrive keeps the important parts visible: what is
              downloading, what is done, where the Drive link is, and whether
              anything needs attention.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {principles.map((item) => (
              <Card
                key={item.title}
                className="p-6 transition-smooth hover:-translate-y-0.5 hover:border-border-default hover:bg-surface-3"
              >
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm text-text-secondary">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </section>

        <section className="border-y border-border-subtle bg-surface-1">
          <div className="container mx-auto grid gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="mb-3 text-sm font-semibold text-primary">
                When to use it
              </p>
              <h2 className="text-3xl font-semibold sm:text-4xl">
                A clean home for repeat download work.
              </h2>
              <p className="mt-4 text-text-secondary">
                Use MirrorDrive when a file lives somewhere else, but you want
                the final copy in your Google Drive with progress you can trust.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {useCases.map((item) => (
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
      </main>
      <Footer />
    </div>
  );
};
