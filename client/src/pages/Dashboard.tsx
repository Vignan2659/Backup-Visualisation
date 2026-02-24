import { useState } from "react";
import { Plus, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardStats } from "@/components/DashboardStats";
import { BackupJobCard } from "@/components/BackupJobCard";
import { BackupCharts } from "@/components/BackupCharts";
import { BackupWizard } from "@/components/BackupWizard";

export default function Dashboard() {
  const [wizardOpen, setWizardOpen] = useState(false);

  const activeJobs = [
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
  ];

  const recentJobs = [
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
  ];

  const hasFailures = [...activeJobs, ...recentJobs].some(job => job.status === "failed");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Backup & Disaster Recovery Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Monitor and manage your backup operations
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => console.log("Refreshing...")}
            data-testid="button-refresh"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button onClick={() => setWizardOpen(true)} data-testid="button-new-backup">
            <Plus className="h-4 w-4 mr-2" />
            New Backup
          </Button>
        </div>
      </div>

      {hasFailures && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
          <p className="text-sm font-medium text-destructive">
            ⚠️ Backup Failure Detected — Check the logs for details.
          </p>
        </div>
      )}

      <DashboardStats
        repositories={3}
        lastBackup="2 hours ago"
        healthPercentage={100}
        totalSize="256 GB"
      />

      <div className="space-y-4">
        <h2 className="text-lg font-medium">Active Jobs</h2>
        {activeJobs.map((job) => (
          <BackupJobCard key={job.id} {...job} />
        ))}
      </div>

      <BackupCharts />

      <div className="space-y-4">
        <h2 className="text-lg font-medium">Recent Backup Jobs</h2>
        <div className="border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium">Job</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Size</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Timestamp</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {[...activeJobs, ...recentJobs].map((job, index) => (
                  <tr key={job.id} className="hover-elevate" data-testid={`table-row-${job.id}`}>
                    <td className="px-4 py-3 text-sm font-medium">{job.name}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium ${
                          job.status === "completed"
                            ? "bg-chart-2/10 text-chart-2"
                            : job.status === "failed"
                            ? "bg-destructive/10 text-destructive"
                            : job.status === "running"
                            ? "bg-chart-1/10 text-chart-1"
                            : "bg-chart-3/10 text-chart-3"
                        }`}
                      >
                        {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {"sizeTransferred" in job ? job.sizeTransferred : "—"}
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {index === 0 ? "Just now" : index === 1 ? "5 min ago" : index === 2 ? "2 hours ago" : "1 day ago"}
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {"duration" in job ? job.duration : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <BackupWizard open={wizardOpen} onOpenChange={setWizardOpen} />
    </div>
  );
}
