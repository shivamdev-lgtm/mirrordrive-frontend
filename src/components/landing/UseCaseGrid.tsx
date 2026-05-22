import { Archive, Clapperboard, CloudDownload, Database } from "lucide-react";

const useCases = [
  {
    title: "Archive public datasets",
    description: "Move large remote archives into Drive without tying up a laptop.",
    icon: Database,
  },
  {
    title: "Collect media assets",
    description: "Download long videos or audio and save them straight to Google Drive.",
    icon: Clapperboard,
  },
  {
    title: "Select torrent files",
    description: "Select only the files you want before starting a torrent download.",
    icon: CloudDownload,
  },
  {
    title: "Zip & extract",
    description: "Compress downloads into a ZIP or extract archives automatically.",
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
            Perfect for downloads you do again and again.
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
