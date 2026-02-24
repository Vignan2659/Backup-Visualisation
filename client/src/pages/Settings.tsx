import { useState } from "react";
import { Save } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Settings() {
  const [settings, setSettings] = useState({
    retentionDays: "30",
    autoBackup: true,
    compressionLevel: "medium",
    maxConcurrentJobs: "3",
  });

  const handleSave = () => {
    console.log("Saving settings:", settings);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Configure global backup preferences
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Retention Policy</CardTitle>
          <CardDescription>
            Configure how long to keep backup snapshots
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="retention">Default Retention Period (days)</Label>
            <Input
              id="retention"
              type="number"
              value={settings.retentionDays}
              onChange={(e) => setSettings({ ...settings, retentionDays: e.target.value })}
              data-testid="input-retention-days"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Backup Options</CardTitle>
          <CardDescription>
            General backup behavior settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="auto-backup">Enable Auto Backup</Label>
              <p className="text-sm text-muted-foreground">
                Automatically run scheduled backups
              </p>
            </div>
            <Switch
              id="auto-backup"
              checked={settings.autoBackup}
              onCheckedChange={(autoBackup) => setSettings({ ...settings, autoBackup })}
              data-testid="switch-auto-backup"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="compression">Compression Level</Label>
            <Select
              value={settings.compressionLevel}
              onValueChange={(compressionLevel) => setSettings({ ...settings, compressionLevel })}
            >
              <SelectTrigger id="compression" data-testid="select-compression">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="concurrent">Max Concurrent Jobs</Label>
            <Input
              id="concurrent"
              type="number"
              value={settings.maxConcurrentJobs}
              onChange={(e) => setSettings({ ...settings, maxConcurrentJobs: e.target.value })}
              data-testid="input-concurrent-jobs"
            />
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleSave} data-testid="button-save-settings">
        <Save className="h-4 w-4 mr-2" />
        Save Settings
      </Button>
    </div>
  );
}
