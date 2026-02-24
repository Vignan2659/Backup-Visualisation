import { BackupJobCard } from "../BackupJobCard";

export default function BackupJobCardExample() {
  return (
    <div className="space-y-4 max-w-2xl">
      <BackupJobCard
        id="1"
        name="Documents Backup"
        status="running"
        progress={65}
        filesProcessed={1250}
        totalFiles={2000}
        sizeTransferred="1.2 GB"
        logs={["Starting backup...", "Scanning files...", "Processing /documents/work"]}
      />
      <BackupJobCard
        id="2"
        name="Media Backup"
        status="queued"
      />
      <BackupJobCard
        id="3"
        name="System Backup"
        status="completed"
        duration="5m 32s"
        filesProcessed={5000}
        totalFiles={5000}
      />
      <BackupJobCard
        id="4"
        name="Config Backup"
        status="failed"
        error="Repository not found: /mnt/backup/config"
        logs={["Initializing...", "Error: Cannot connect to repository"]}
      />
    </div>
  );
}
