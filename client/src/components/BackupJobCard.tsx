import { useState } from "react";
import { Play, CheckCircle2, XCircle, Clock, ChevronDown, ChevronUp, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type JobStatus = "running" | "queued" | "completed" | "failed";

interface BackupJobCardProps {
  id: string;
  name: string;
  status: JobStatus;
  progress?: number;
  filesProcessed?: number;
  totalFiles?: number;
  sizeTransferred?: string;
  duration?: string;
  logs?: string[];
  error?: string;
}

const statusConfig = {
  running: {
    icon: Loader2,
    label: "Running",
    className: "text-chart-1 animate-spin",
    badgeVariant: "default" as const,
  },
  queued: {
    icon: Clock,
    label: "Queued",
    className: "text-chart-3",
    badgeVariant: "secondary" as const,
  },
  completed: {
    icon: CheckCircle2,
    label: "Completed",
    className: "text-chart-2",
    badgeVariant: "outline" as const,
  },
  failed: {
    icon: XCircle,
    label: "Failed",
    className: "text-destructive",
    badgeVariant: "destructive" as const,
  },
};

export function BackupJobCard({
  id,
  name,
  status,
  progress = 0,
  filesProcessed = 0,
  totalFiles = 0,
  sizeTransferred,
  duration,
  logs = [],
  error,
}: BackupJobCardProps) {
  const [expanded, setExpanded] = useState(false);
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Card data-testid={`job-card-${id}`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <div className={cn("mt-1", config.className)}>
            <Icon className="h-5 w-5" />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="font-medium truncate" data-testid={`job-name-${id}`}>{name}</h3>
              <Badge variant={config.badgeVariant} data-testid={`job-status-${id}`}>
                {config.label}
              </Badge>
            </div>

            {status === "running" && (
              <div className="space-y-2 mb-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    {filesProcessed} / {totalFiles} files
                  </span>
                  <span className="font-medium">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" data-testid={`job-progress-${id}`} />
                {sizeTransferred && (
                  <p className="text-xs text-muted-foreground">{sizeTransferred} transferred</p>
                )}
              </div>
            )}

            {duration && (
              <p className="text-sm text-muted-foreground">Duration: {duration}</p>
            )}

            {error && (
              <div className="mt-2 p-2 bg-destructive/10 rounded-md">
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            {logs.length > 0 && (
              <div className="mt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setExpanded(!expanded)}
                  className="h-8 px-2"
                  data-testid={`button-expand-logs-${id}`}
                >
                  {expanded ? <ChevronUp className="h-4 w-4 mr-1" /> : <ChevronDown className="h-4 w-4 mr-1" />}
                  {expanded ? "Hide" : "Show"} Logs
                </Button>

                {expanded && (
                  <div className="mt-2 p-3 bg-muted rounded-md max-h-48 overflow-y-auto">
                    <pre className="text-xs font-mono whitespace-pre-wrap">
                      {logs.join("\n")}
                    </pre>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
