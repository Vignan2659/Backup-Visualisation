import { SnapshotBrowser } from "@/components/SnapshotBrowser";

export default function Snapshots() {
  const snapshots = [
    {
      id: "snap-1",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      repository: "Production Backup",
      filesCount: 1523,
      size: "12.5 GB",
      tags: ["automated", "daily"],
    },
    {
      id: "snap-2",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      repository: "Documents",
      filesCount: 456,
      size: "2.3 GB",
      tags: ["manual"],
    },
    {
      id: "snap-3",
      timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000),
      repository: "Media Files",
      filesCount: 2340,
      size: "45.8 GB",
    },
    {
      id: "snap-4",
      timestamp: new Date(Date.now() - 72 * 60 * 60 * 1000),
      repository: "Production Backup",
      filesCount: 1498,
      size: "12.3 GB",
      tags: ["automated", "daily"],
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Snapshots</h1>
        <p className="text-sm text-muted-foreground">
          Browse and restore from backup snapshots
        </p>
      </div>

      <SnapshotBrowser
        snapshots={snapshots}
        onRestore={(id) => console.log("Restore snapshot:", id)}
        onDelete={(id) => console.log("Delete snapshot:", id)}
      />
    </div>
  );
}
