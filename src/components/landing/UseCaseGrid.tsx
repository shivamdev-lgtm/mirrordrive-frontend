import { Archive, Clapperboard, CloudDownload, Database } from "lucide-react";

const useCases = [
  {
    title: "Archive public datasets",
    description: "Move large remote archives into Drive without tying up a laptop.",
    icon: Database,
  },
  {
    title: "Collect media assets",
    description: "Mirror long media files and keep the final output in one workspace.",
    icon: Clapperboard,
  },
  {
    title: "Select torrent files",
    description: "Pick the exact files needed before queueing a torrent mirror.",
    icon: CloudDownload,
  },
  {
    title: "Package deliveries",
    description: "Compress folders or extract archives as part of the mirror flow.",
    icon: Archive,
  },
];

export const UseCaseGrid = () => {
  return (
    <section className="border-y border-border-subtle bg-surface-1">
      <div className="container mx-auto px-4 py-16 sm:px-6">
        <div className="mb-8 max-w-3xl">
          <p className="mb-3 text-sm font-semibold text-primary">Use cases</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Built for file movement jobs that keep coming back.
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {useCases.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-border-subtle bg-surface-2 p-6 shadow-soft transition-smooth hover:-translate-y-0.5 hover:border-border-default hover:bg-surface-3"
            >
              <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm text-text-secondary">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
