import { MirrorCard } from "./MirrorCard";

const mockMirrors = [
  {
    id: "1",
    title: "Ubuntu 22.04.3 Desktop ISO",
    type: "archive" as const,
    status: "completed" as const,
    progress: 100,
    size: "4.7 GB",
    createdAt: "2 hours ago",
    downloadUrl: "https://drive.google.com/file/d/example1",
    shareUrl: "https://mirror-vault.com/share/ubuntu-desktop-iso"
  },
  {
    id: "2", 
    title: "Cyberpunk 2077 - Official Soundtrack",
    type: "audio" as const,
    status: "downloading" as const,
    progress: 67,
    size: "892 MB",
    createdAt: "15 minutes ago"
  },
  {
    id: "3",
    title: "The Matrix (1999) - 4K Remaster",
    type: "video" as const,
    status: "completed" as const,
    progress: 100,
    size: "15.2 GB", 
    createdAt: "1 day ago",
    downloadUrl: "https://drive.google.com/file/d/example2",
    shareUrl: "https://mirror-vault.com/share/matrix-4k"
  },
  {
    id: "4",
    title: "React Documentation PDF",
    type: "document" as const,
    status: "queued" as const,
    progress: 0,
    size: "2.1 MB",
    createdAt: "5 minutes ago"
  },
  {
    id: "5",
    title: "Complete Python Course Archive",
    type: "archive" as const,
    status: "failed" as const,
    progress: 0,
    size: "8.9 GB",
    createdAt: "3 hours ago"
  },
  {
    id: "6",
    title: "Lofi Hip Hop Mix - Study Beats",
    type: "audio" as const,
    status: "completed" as const,
    progress: 100,
    size: "156 MB",
    createdAt: "6 hours ago",
    downloadUrl: "https://drive.google.com/file/d/example3",
    shareUrl: "https://mirror-vault.com/share/lofi-mix"
  }
];

export const MirrorGrid = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Your Mirrors</h2>
        <div className="text-sm text-muted-foreground">
          {mockMirrors.length} total mirrors
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockMirrors.map((mirror) => (
          <MirrorCard key={mirror.id} {...mirror} />
        ))}
      </div>
    </div>
  );
};