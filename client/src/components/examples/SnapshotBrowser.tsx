import { SnapshotBrowser } from "../SnapshotBrowser";

const mockSnapshots = [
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
];

export default function SnapshotBrowserExample() {
  return (
    <div className="max-w-4xl">
      <SnapshotBrowser
        snapshots={mockSnapshots}
        onRestore={(id) => console.log("Restore:", id)}
        onDelete={(id) => console.log("Delete:", id)}
      />
    </div>
  );
}
