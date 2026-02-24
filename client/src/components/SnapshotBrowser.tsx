import { useState } from "react";
import { Calendar, FolderTree, Download, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";

interface Snapshot {
  id: string;
  timestamp: Date;
  repository: string;
  filesCount: number;
  size: string;
  tags?: string[];
}

interface SnapshotBrowserProps {
  snapshots: Snapshot[];
  onRestore?: (snapshotId: string) => void;
  onDelete?: (snapshotId: string) => void;
}

export function SnapshotBrowser({ snapshots, onRestore, onDelete }: SnapshotBrowserProps) {
  const [selectedSnapshot, setSelectedSnapshot] = useState<string | null>(null);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Snapshot History
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {snapshots.map((snapshot) => (
            <div
              key={snapshot.id}
              className={`border rounded-lg p-4 hover-elevate cursor-pointer ${
                selectedSnapshot === snapshot.id ? "border-primary" : ""
              }`}
              onClick={() => setSelectedSnapshot(snapshot.id)}
              data-testid={`snapshot-${snapshot.id}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-medium">{snapshot.repository}</span>
                    {snapshot.tags?.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDistanceToNow(snapshot.timestamp, { addSuffix: true })}
                    </span>
                    <span className="flex items-center gap-1">
                      <FolderTree className="h-3 w-3" />
                      {snapshot.filesCount} files
                    </span>
                    <span>{snapshot.size}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRestore?.(snapshot.id);
                      console.log("Restoring snapshot:", snapshot.id);
                    }}
                    data-testid={`button-restore-${snapshot.id}`}
                  >
                    <Download className="h-4 w-4 mr-1" />
                    Restore
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete?.(snapshot.id);
                      console.log("Deleting snapshot:", snapshot.id);
                    }}
                    data-testid={`button-delete-${snapshot.id}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {snapshots.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No snapshots available
          </div>
        )}
      </CardContent>
    </Card>
  );
}
