import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BackupJobCard } from "@/components/BackupJobCard";

export default function Jobs() {
  const [activeTab, setActiveTab] = useState("all");

  const allJobs = [
    {
      id: "job-1",
      name: "Documents Backup",
      status: "running" as const,
      progress: 65,
      filesProcessed: 1250,
      totalFiles: 2000,
      sizeTransferred: "1.2 GB",
      logs: ["Starting backup...", "Scanning files...", "Processing /documents/work"],
    },
    {
      id: "job-2",
      name: "Media Backup",
      status: "queued" as const,
    },
    {
      id: "job-3",
      name: "System Backup",
      status: "completed" as const,
      duration: "5m 32s",
      filesProcessed: 5000,
      totalFiles: 5000,
    },
    {
      id: "job-4",
      name: "Config Backup",
      status: "failed" as const,
      error: "Repository not found: /mnt/backup/config",
      logs: ["Initializing...", "Error: Cannot connect to repository"],
    },
    {
      id: "job-5",
      name: "Database Backup",
      status: "completed" as const,
      duration: "8m 15s",
      filesProcessed: 1200,
      totalFiles: 1200,
    },
  ];

  const runningJobs = allJobs.filter(j => j.status === "running");
  const queuedJobs = allJobs.filter(j => j.status === "queued");
  const completedJobs = allJobs.filter(j => j.status === "completed");
  const failedJobs = allJobs.filter(j => j.status === "failed");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Backup Jobs</h1>
        <p className="text-sm text-muted-foreground">
          Monitor all backup job activities and logs
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all" data-testid="tab-all">
            All ({allJobs.length})
          </TabsTrigger>
          <TabsTrigger value="running" data-testid="tab-running">
            Running ({runningJobs.length})
          </TabsTrigger>
          <TabsTrigger value="queued" data-testid="tab-queued">
            Queued ({queuedJobs.length})
          </TabsTrigger>
          <TabsTrigger value="completed" data-testid="tab-completed">
            Completed ({completedJobs.length})
          </TabsTrigger>
          <TabsTrigger value="failed" data-testid="tab-failed">
            Failed ({failedJobs.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {allJobs.map((job) => (
            <BackupJobCard key={job.id} {...job} />
          ))}
        </TabsContent>

        <TabsContent value="running" className="space-y-4">
          {runningJobs.length > 0 ? (
            runningJobs.map((job) => <BackupJobCard key={job.id} {...job} />)
          ) : (
            <p className="text-center py-8 text-muted-foreground">No running jobs</p>
          )}
        </TabsContent>

        <TabsContent value="queued" className="space-y-4">
          {queuedJobs.length > 0 ? (
            queuedJobs.map((job) => <BackupJobCard key={job.id} {...job} />)
          ) : (
            <p className="text-center py-8 text-muted-foreground">No queued jobs</p>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedJobs.length > 0 ? (
            completedJobs.map((job) => <BackupJobCard key={job.id} {...job} />)
          ) : (
            <p className="text-center py-8 text-muted-foreground">No completed jobs</p>
          )}
        </TabsContent>

        <TabsContent value="failed" className="space-y-4">
          {failedJobs.length > 0 ? (
            failedJobs.map((job) => <BackupJobCard key={job.id} {...job} />)
          ) : (
            <p className="text-center py-8 text-muted-foreground">No failed jobs</p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
