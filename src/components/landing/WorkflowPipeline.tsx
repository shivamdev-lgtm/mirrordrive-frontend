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
    title: "Analyze file",
    description: "MirrorDrive checks the file details before starting the download.",
    icon: FileSearch,
  },
  {
    title: "Download",
    description: "Watch live progress, speed, and estimated time on your dashboard.",
    icon: DatabaseZap,
  },
  {
    title: "Process",
    description: "Keep files as-is, extract compressed archives, or bundle into a ZIP.",
    icon: Archive,
  },
  {
    title: "Upload",
    description: "Your files are uploaded to your Google Drive automatically.",
    icon: CloudUpload,
  },
  {
    title: "Share",
    description: "Open or share your Google Drive link once the download is done.",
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
              className="relative overflow-hidden rounded-2xl border border-border-subtle bg-surface-2 p-5 pr-20 shadow-soft xl:pr-5"
            >
              {index < steps.length - 1 && (
                <div className="absolute left-[calc(100%-0.5rem)] top-9 hidden h-px w-4 bg-border-strong xl:block" />
              )}
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <step.icon className="h-5 w-5" />
              </div>
              <p className="pointer-events-none absolute right-4 top-4 font-mono text-4xl font-semibold leading-none text-primary/20 tabular md:top-5 md:text-5xl xl:right-3 xl:top-3 xl:text-4xl xl:text-primary/15">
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
