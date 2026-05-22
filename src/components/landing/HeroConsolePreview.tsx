import {
  Archive,
  CheckCircle,
  Cloud,
  DatabaseZap,
  Download,
  Link2,
  ShieldCheck,
  UploadCloud,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const pipelineRows = [
  {
    name: "dataset-release.zip",
    source: "Direct URL",
    status: "Downloading",
    value: 68,
    meta: "42 MB/s - ETA 04:12",
    icon: Download,
    tone: "text-primary",
  },
  {
    name: "film-archive.torrent",
    source: "Torrent",
    status: "Processing",
    value: 88,
    meta: "Extract queue - 14 files",
    icon: Archive,
    tone: "text-warning",
  },
  {
    name: "lecture-series.mp4",
    source: "Media URL",
    status: "Uploading",
    value: 94,
    meta: "Drive handoff active",
    icon: UploadCloud,
    tone: "text-info",
  },
];

const handoffItems = [
  { label: "Destination", value: "Google Drive", icon: Cloud },
  { label: "Workspace", value: "Private user scope", icon: ShieldCheck },
  { label: "Final link", value: "Ready on completion", icon: Link2 },
];

export const HeroConsolePreview = () => {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute -inset-4 rounded-[2rem] bg-primary/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-3xl border border-border-subtle bg-surface-2/90 p-4 shadow-soft enterprise-ring">
        <div className="absolute inset-0 bg-dot-pattern opacity-30 masked-fade" />
        <div className="relative rounded-2xl border border-border-subtle bg-surface-1/90 p-4">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <Badge className="mb-3 bg-primary/15 text-primary">
                Live pipeline preview
              </Badge>
              <h2 className="text-xl font-semibold">Transfer command center</h2>
              <p className="text-sm text-text-secondary">
                Monitor intake, workers, post-processing, and Drive delivery in
                one focused surface.
              </p>
            </div>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <DatabaseZap className="h-5 w-5" />
            </div>
          </div>

          <div className="space-y-3">
            {pipelineRows.map((row) => (
              <div
                key={row.name}
                className="rounded-2xl border border-border-subtle bg-surface-2 p-4"
              >
                <div className="mb-3 flex items-start gap-3">
                  <div className={`rounded-lg bg-surface-3 p-2 ${row.tone}`}>
                    <row.icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <p className="truncate text-sm font-semibold">
                        {row.name}
                      </p>
                      <span className="shrink-0 rounded-full bg-surface-3 px-2.5 py-1 text-xs font-medium text-text-secondary">
                        {row.status}
                      </span>
                    </div>
                    <p className="text-xs text-text-tertiary">{row.source}</p>
                  </div>
                </div>
                <Progress value={row.value} />
                <div className="mt-2 flex items-center justify-between text-xs text-text-secondary">
                  <span>{row.meta}</span>
                  <span className="font-mono tabular">{row.value}%</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {handoffItems.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-border-subtle bg-surface-2 p-3"
              >
                <item.icon className="mb-3 h-4 w-4 text-primary" />
                <p className="text-xs text-text-tertiary">{item.label}</p>
                <p className="mt-1 text-sm font-semibold leading-5">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative mt-3 flex items-center gap-2 rounded-2xl border border-border-subtle bg-surface-1/90 px-4 py-3 text-sm text-text-secondary">
          <CheckCircle className="h-4 w-4 text-success" />
          Queue updates stream into the dashboard as workers progress.
        </div>
      </div>
    </div>
  );
};
