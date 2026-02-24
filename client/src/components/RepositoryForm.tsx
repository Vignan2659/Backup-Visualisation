import { useState } from "react";
import { Database, Eye, EyeOff } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type StorageType = "local" | "s3" | "b2" | "sftp";

interface RepositoryFormProps {
  onSubmit?: (data: any) => void;
}

export function RepositoryForm({ onSubmit }: RepositoryFormProps) {
  const [storageType, setStorageType] = useState<StorageType>("local");
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    password: "",
    s3Bucket: "",
    s3AccessKey: "",
    s3SecretKey: "",
    s3Region: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Repository form submitted:", { storageType, ...formData });
    onSubmit?.({ storageType, ...formData });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="h-5 w-5" />
          Configure Repository
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="repo-name">Repository Name</Label>
            <Input
              id="repo-name"
              placeholder="My Backup Repository"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              data-testid="input-repo-name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="storage-type">Storage Type</Label>
            <Select value={storageType} onValueChange={(v) => setStorageType(v as StorageType)}>
              <SelectTrigger id="storage-type" data-testid="select-storage-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="local">Local Filesystem</SelectItem>
                <SelectItem value="s3">Amazon S3</SelectItem>
                <SelectItem value="b2">Backblaze B2</SelectItem>
                <SelectItem value="sftp">SFTP</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {storageType === "local" && (
            <div className="space-y-2">
              <Label htmlFor="location">Local Path</Label>
              <Input
                id="location"
                placeholder="/mnt/backup"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                data-testid="input-location"
              />
            </div>
          )}

          {storageType === "s3" && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="s3-bucket">S3 Bucket</Label>
                <Input
                  id="s3-bucket"
                  placeholder="my-backup-bucket"
                  value={formData.s3Bucket}
                  onChange={(e) => setFormData({ ...formData, s3Bucket: e.target.value })}
                  data-testid="input-s3-bucket"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="s3-access">Access Key</Label>
                  <Input
                    id="s3-access"
                    placeholder="AKIAIOSFODNN7EXAMPLE"
                    value={formData.s3AccessKey}
                    onChange={(e) => setFormData({ ...formData, s3AccessKey: e.target.value })}
                    data-testid="input-s3-access"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="s3-region">Region</Label>
                  <Input
                    id="s3-region"
                    placeholder="us-east-1"
                    value={formData.s3Region}
                    onChange={(e) => setFormData({ ...formData, s3Region: e.target.value })}
                    data-testid="input-s3-region"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="password">Encryption Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter secure password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                data-testid="input-password"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full"
                onClick={() => setShowPassword(!showPassword)}
                data-testid="button-toggle-password"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          <Button type="submit" className="w-full" data-testid="button-create-repo">
            Create Repository
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
