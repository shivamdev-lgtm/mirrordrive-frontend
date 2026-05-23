import {
  AlertTriangle,
  CheckCircle,
  Cloud,
  Gauge,
  HardDrive,
  UploadCloud,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

const stats = [
  { label: "Active downloads", value: "12", icon: Gauge, tone: "text-primary" },
  { label: "Speed", value: "148 MB/s", icon: UploadCloud, tone: "text-info" },
  { label: "Total downloaded", value: "2.8 TB", icon: HardDrive, tone: "text-success" },
  { label: "Needs attention", value: "1", icon: AlertTriangle, tone: "text-warning" },
];

const rows = [
  {
    name: "satellite-imagery-batch.zip",
    status: "Downloading",
    progress: 72,
    destination: "Research Drive",
  },
  {
    name: "event-footage-master.torrent",
    status: "Uploading",
    progress: 91,
    destination: "Media Ops",
  },
  {
    name: "public-model-weights.tar",
    status: "Completed",
    progress: 100,
    destination: "ML Archive",
  },
];

export const ProductConsolePreview = () => {
  return (
    <section id="features" className="border-y border-border-subtle bg-surface-1">
      <div className="container mx-auto px-4 py-16 sm:px-6">
        <div className="mb-8 grid gap-4 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold text-primary">
              How it looks
            </p>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              More than a download button. A full dashboard.
            </h2>
          </div>
          <p className="max-w-2xl text-text-secondary lg:ml-auto">
            Track active downloads, see what's finished, and get your Drive
            links all in one place.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-border-subtle bg-surface-2 shadow-soft">
          <div className="border-b border-border-subtle bg-surface-3/60 p-4">
            <div className="grid gap-3 md:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-border-subtle bg-surface-2 p-4"
                >
                  <stat.icon className={`mb-4 h-5 w-5 ${stat.tone}`} />
                  <p className="text-2xl font-semibold tabular">{stat.value}</p>
                  <p className="text-sm text-text-secondary">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-0 lg:grid-cols-[1.35fr_0.65fr]">
            <div className="divide-y divide-border-subtle">
              {rows.map((row) => (
                <div key={row.name} className="p-5">
                  <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{row.name}</p>
                      <p className="text-sm text-text-secondary">
                        {row.destination}
                      </p>
                    </div>
                    <span className="w-fit rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-primary">
                      {row.status}
                    </span>
                  </div>
                  <Progress value={row.progress} />
                  <div className="mt-2 flex justify-between text-xs text-text-secondary">
                    <span>Uploading to Drive</span>
                    <span className="font-mono tabular">{row.progress}%</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border-subtle bg-surface-1 p-5 lg:border-l lg:border-t-0">
              <div className="rounded-2xl border border-border-subtle bg-surface-2 p-5">
                <Cloud className="mb-5 h-6 w-6 text-primary" />
                <h3 className="text-lg font-semibold">Google Drive uploads</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  When downloads finish, your Google Drive link shows up on the
                  details page.
                </p>
                <div className="mt-5 space-y-3">
                  {["Download complete", "Sharing link ready", "Private to your account"].map(
                    (item) => (
                      <div key={item} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-success" />
                        {item}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
