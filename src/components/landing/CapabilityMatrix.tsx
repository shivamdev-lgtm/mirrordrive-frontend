import { CheckCircle, MinusCircle } from "lucide-react";

const rows = [
  {
    capability: "Live progress",
    url: true,
    torrent: true,
    media: true,
  },
  {
    capability: "Choose specific files",
    url: false,
    torrent: true,
    media: false,
  },
  {
    capability: "Zip or extract",
    url: true,
    torrent: true,
    media: true,
  },
  {
    capability: "Google Drive upload",
    url: true,
    torrent: true,
    media: true,
  },
  {
    capability: "Download history",
    url: true,
    torrent: true,
    media: true,
  },
];

const CapabilityValue = ({ enabled }: { enabled: boolean }) => {
  return enabled ? (
    <span className="inline-flex items-center gap-1.5 text-success">
      <CheckCircle className="h-4 w-4" />
      Yes
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 text-text-tertiary">
      <MinusCircle className="h-4 w-4" />
      No
    </span>
  );
};

const capabilityTypes = [
  { key: "url", label: "URL" },
  { key: "torrent", label: "Torrent" },
  { key: "media", label: "Media" },
] as const;

export const CapabilityMatrix = () => {
  return (
    <section id="capabilities" className="container mx-auto px-4 py-16 sm:px-6">
      <div className="mb-8 grid gap-4 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
        <div>
          <p className="mb-3 text-sm font-semibold text-primary">
            Feature comparison
          </p>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            What each download type supports.
          </h2>
        </div>
        <p className="max-w-2xl text-text-secondary lg:ml-auto">
          Here's what you can do with each type of download.
        </p>
      </div>

      <div className="space-y-3 min-[375px]:hidden">
        {rows.map((row) => (
          <div
            key={row.capability}
            className="rounded-2xl border border-border-subtle bg-surface-2 p-4 shadow-soft"
          >
            <h3 className="text-sm font-semibold">{row.capability}</h3>
            <div className="mt-3 grid gap-2">
              {capabilityTypes.map((type) => (
                <div
                  key={type.key}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-1 px-3 py-2 text-sm"
                >
                  <span className="text-xs font-semibold uppercase text-text-tertiary">
                    {type.label}
                  </span>
                  <CapabilityValue enabled={row[type.key]} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="hidden overflow-hidden rounded-3xl border border-border-subtle bg-surface-2 shadow-soft min-[375px]:block">
        <div className="grid grid-cols-[1.4fr_repeat(3,0.8fr)] border-b border-border-subtle bg-surface-3 px-4 py-3 text-xs font-semibold uppercase text-text-secondary">
          <span>Capability</span>
          <span>URL</span>
          <span>Torrent</span>
          <span>Media</span>
        </div>
        <div className="divide-y divide-border-subtle">
          {rows.map((row) => (
            <div
              key={row.capability}
              className="grid grid-cols-[1.4fr_repeat(3,0.8fr)] items-center px-4 py-4 text-sm"
            >
              <span className="font-medium">{row.capability}</span>
              <CapabilityValue enabled={row.url} />
              <CapabilityValue enabled={row.torrent} />
              <CapabilityValue enabled={row.media} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
