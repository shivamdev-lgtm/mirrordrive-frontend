import {
  Archive,
  CloudUpload,
  DatabaseZap,
  FileSearch,
  Link2,
  Share2,
} from "lucide-react";

const steps = [
  {
    title: "Submit source",
    description: "Paste a URL, magnet link, media URL, or upload a torrent file.",
    icon: Link2,
  },
  {
    title: "Resolve metadata",
    description: "MirrorDrive reads source details before placing work in queue.",
    icon: FileSearch,
  },
  {
    title: "Download",
    description: "Workers stream progress, speed, size, and ETA into the dashboard.",
    icon: DatabaseZap,
  },
  {
    title: "Process",
    description: "Keep original files, extract archives, or compress into ZIP.",
    icon: Archive,
  },
  {
    title: "Upload",
    description: "Finished output is delivered to the configured Drive destination.",
    icon: CloudUpload,
  },
  {
    title: "Share",
    description: "Open the final Drive link from mirror details when complete.",
    icon: Share2,
  },
];

export const WorkflowPipeline = () => {
  return (
    <section id="workflow" className="relative overflow-hidden bg-surface-0">
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      <div className="container relative mx-auto px-4 py-16 sm:px-6">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-semibold text-primary">Workflow</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            From remote source to Drive link, with every stage visible.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="relative rounded-2xl border border-border-subtle bg-surface-2 p-5 shadow-soft"
            >
              {index < steps.length - 1 && (
                <div className="absolute left-[calc(100%-0.5rem)] top-9 hidden h-px w-4 bg-border-strong xl:block" />
              )}
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <step.icon className="h-5 w-5" />
              </div>
              <p className="font-mono text-xs text-primary tabular">
                0{index + 1}
              </p>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-text-secondary">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
