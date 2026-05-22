import { CheckCircle, MinusCircle } from "lucide-react";

const rows = [
  {
    capability: "Live progress",
    url: true,
    torrent: true,
    media: true,
  },
  {
    capability: "Selective file picking",
    url: false,
    torrent: true,
    media: false,
  },
  {
    capability: "Archive or extract",
    url: true,
    torrent: true,
    media: true,
  },
  {
    capability: "Drive delivery",
    url: true,
    torrent: true,
    media: true,
  },
  {
    capability: "Workspace history",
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

export const CapabilityMatrix = () => {
  return (
    <section id="capabilities" className="container mx-auto px-4 py-16 sm:px-6">
      <div className="mb-8 grid gap-4 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
        <div>
          <p className="mb-3 text-sm font-semibold text-primary">
            Capability map
          </p>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Clear support across every mirror type.
          </h2>
        </div>
        <p className="max-w-2xl text-text-secondary lg:ml-auto">
          Enterprise users need to know what each source type can do before they
          create work. This matrix keeps the product honest and scannable.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-border-subtle bg-surface-2 shadow-soft">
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
