import { useState, useEffect } from "react";
import { Plus, Database, Trash2, Edit, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RepositoryForm } from "@/components/RepositoryForm";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { backupService } from "@/services/backupService";

interface Repository {
  id: string;
  name: string;
  type: string;
  location: string;
  status: "healthy" | "error";
  lastBackup?: string;
  size?: string;
}

export default function Repositories() {
  const [showForm, setShowForm] = useState(false);
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const loadRepositories = async () => {
    try {
      setLoading(true);
      const snapshots = await backupService.listSnapshots();
      
      // Convert snapshots to repositories for display
      const repos: Repository[] = snapshots.map((snapshot, index) => ({
        id: snapshot.id,
        name: `Backup ${index + 1}`,
        type: "Local",
        location: snapshot.paths.join(", "),
        status: "healthy" as const,
        lastBackup: new Date(snapshot.time).toLocaleString(),
        size: snapshot.summary ? `${(snapshot.summary.total_bytes_processed / 1024 / 1024).toFixed(2)} MB` : "N/A",
      }));

      setRepositories(repos);
    } catch (error: any) {
      toast({
        title: "Failed to load repositories",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRepositories();
  }, []);

  const handleFormSubmit = async (data: any) => {
    try {
      // For now, just initialize the repository
      await backupService.initRepository();
      
      toast({
        title: "Repository added",
        description: "Your repository has been configured successfully",
      });

      setShowForm(false);
      loadRepositories();
    } catch (error: any) {
      toast({
        title: "Failed to add repository",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Repositories</h1>
          <p className="text-sm text-muted-foreground">
            Manage backup destinations and storage locations ({repositories.length} {repositories.length === 1 ? 'snapshot' : 'snapshots'})
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={loadRepositories}
            disabled={loading}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button onClick={() => setShowForm(true)} data-testid="button-add-repository">
            <Plus className="h-4 w-4 mr-2" />
            Add Repository
          </Button>
        </div>
      </div>

      {loading && (
        <div className="text-center py-12">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto text-muted-foreground" />
          <p className="mt-4 text-sm text-muted-foreground">Loading repositories...</p>
        </div>
      )}

      {!loading && repositories.length === 0 && (
        <div className="text-center py-12 border rounded-lg">
          <Database className="h-12 w-12 mx-auto text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold">No backups yet</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Create your first backup to get started
          </p>
        </div>
      )}

      {!loading && repositories.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {repositories.map((repo) => (
            <Card key={repo.id} data-testid={`repository-${repo.id}`}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-muted-foreground" />
                  <h3 className="font-medium">{repo.name}</h3>
                </div>
                <Badge variant={repo.status === "healthy" ? "outline" : "destructive"}>
                  {repo.status}
                </Badge>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <span className="font-medium">{repo.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Location:</span>
                  <span className="font-mono text-xs truncate max-w-[150px]">
                    {repo.location}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Backup:</span>
                  <span>{repo.lastBackup}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Size:</span>
                  <span className="font-medium">{repo.size}</span>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => console.log("Edit repo:", repo.id)}
                  data-testid={`button-edit-${repo.id}`}
                >
                  <Edit className="h-4 w-4 mr-1" />
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => console.log("Delete repo:", repo.id)}
                  data-testid={`button-delete-${repo.id}`}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        </div>
      )}

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New Repository</DialogTitle>
          </DialogHeader>
          <RepositoryForm onSubmit={handleFormSubmit} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
