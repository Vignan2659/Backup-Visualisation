import { useState } from "react";
import { ChevronRight, Check, FolderTree, Database, Settings, Eye } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { FileTreePicker } from "@/components/FileTreePicker";
import { backupService } from "@/services/backupService";
import { useToast } from "@/hooks/use-toast";

interface Step {
  id: number;
  title: string;
  icon: React.ReactNode;
}

const steps: Step[] = [
  { id: 1, title: "Select Files", icon: <FolderTree className="h-4 w-4" /> },
  { id: 2, title: "Configure Options", icon: <Settings className="h-4 w-4" /> },
  { id: 3, title: "Review & Run", icon: <Eye className="h-4 w-4" /> },
];

// Sample file tree for demonstration
// Using generic home directory paths
const sampleFiles = [
  {
    id: "/home/user/Documents",
    name: "Documents",
    path: "/home/user/Documents",
    type: "folder" as const,
    children: [
      {
        id: "/home/user/Documents/Work",
        name: "Work",
        path: "/home/user/Documents/Work",
        type: "folder" as const,
      },
      {
        id: "/home/user/Documents/Personal",
        name: "Personal",
        path: "/home/user/Documents/Personal",
        type: "folder" as const,
      },
    ],
  },
  {
    id: "/home/user/Downloads",
    name: "Downloads",
    path: "/home/user/Downloads",
    type: "folder" as const,
  },
  {
    id: "/home/user/Pictures",
    name: "Pictures",
    path: "/home/user/Pictures",
    type: "folder" as const,
  },
  {
    id: "/home/user/Desktop",
    name: "Desktop",
    path: "/home/user/Desktop",
    type: "folder" as const,
  },
  {
    id: "/home/user/test-backup-files",
    name: "test-backup-files",
    path: "/home/user/test-backup-files",
    type: "folder" as const,
  },
];

interface BackupWizardProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BackupWizard({ open, onOpenChange }: BackupWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedPaths, setSelectedPaths] = useState<string[]>([]);
  const [backupName, setBackupName] = useState("");
  const [tags, setTags] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleNext = async () => {
    if (currentStep === 1 && selectedPaths.length === 0) {
      toast({
        title: "No files selected",
        description: "Please select at least one file or folder to backup",
        variant: "destructive",
      });
      return;
    }

    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      // Start backup
      await handleStartBackup();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStartBackup = async () => {
    try {
      setIsSubmitting(true);
      const tagArray = tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : [];
      
      toast({
        title: "Backup started",
        description: `Creating backup of ${selectedPaths.length} ${selectedPaths.length === 1 ? 'item' : 'items'}...`,
      });

      await backupService.createBackup(selectedPaths, tagArray);

      toast({
        title: "Backup completed",
        description: "Your backup has been created successfully",
      });

      onOpenChange(false);
      
      // Reset form
      setCurrentStep(1);
      setSelectedPaths([]);
      setBackupName("");
      setTags("");
    } catch (error: any) {
      toast({
        title: "Backup failed",
        description: error.message || "Failed to create backup",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Create New Backup</DialogTitle>
        </DialogHeader>

        <div className="py-4">
          <div className="flex items-center justify-between mb-8">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={cn(
                      "flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors",
                      currentStep > step.id
                        ? "bg-primary border-primary text-primary-foreground"
                        : currentStep === step.id
                        ? "border-primary text-primary"
                        : "border-border text-muted-foreground"
                    )}
                  >
                    {currentStep > step.id ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      step.icon
                    )}
                  </div>
                  <span
                    className={cn(
                      "text-xs mt-2 text-center",
                      currentStep >= step.id ? "text-foreground font-medium" : "text-muted-foreground"
                    )}
                  >
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      "h-0.5 flex-1 -mt-8 transition-colors",
                      currentStep > step.id ? "bg-primary" : "bg-border"
                    )}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="min-h-[300px] border rounded-lg p-6 bg-muted/50">
            {currentStep === 1 && (
              <div>
                <h3 className="font-semibold mb-4">Select Files and Folders</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Choose which files and directories you want to include in this backup.
                </p>
                <FileTreePicker 
                  files={sampleFiles} 
                  onSelectionChange={setSelectedPaths}
                />
              </div>
            )}
            {currentStep === 2 && (
              <div className="space-y-4">
                <h3 className="font-semibold mb-4">Configure Options</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="backup-name">Backup Name (Optional)</Label>
                    <Input
                      id="backup-name"
                      placeholder="My Important Backup"
                      value={backupName}
                      onChange={(e) => setBackupName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tags">Tags (comma-separated)</Label>
                    <Input
                      id="tags"
                      placeholder="important, daily, documents"
                      value={tags}
                      onChange={(e) => setTags(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}
            {currentStep === 3 && (
              <div>
                <h3 className="font-semibold mb-4">Review & Run</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Review your backup configuration and start the backup process.
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Files:</span>
                    <span className="font-medium">{selectedPaths.length} item{selectedPaths.length !== 1 ? 's' : ''} selected</span>
                  </div>
                  {backupName && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Name:</span>
                      <span className="font-medium">{backupName}</span>
                    </div>
                  )}
                  {tags && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tags:</span>
                      <span className="font-medium">{tags}</span>
                    </div>
                  )}
                  <div className="mt-4 p-3 bg-muted rounded border">
                    <p className="text-xs text-muted-foreground">
                      Selected paths:
                    </p>
                    <ul className="mt-2 space-y-1 text-xs font-mono">
                      {selectedPaths.map((path) => (
                        <li key={path} className="text-foreground">{path}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 1 || isSubmitting}
            data-testid="button-wizard-back"
          >
            Back
          </Button>
          <Button 
            onClick={handleNext} 
            disabled={isSubmitting}
            data-testid="button-wizard-next"
          >
            {isSubmitting ? (
              "Creating Backup..."
            ) : currentStep === steps.length ? (
              "Start Backup"
            ) : (
              <>
                Next
                <ChevronRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
