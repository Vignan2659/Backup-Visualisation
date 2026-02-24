import { NotificationSettings } from "@/components/NotificationSettings";

export default function Notifications() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Notification Settings</h1>
        <p className="text-sm text-muted-foreground">
          Configure how you receive backup status updates
        </p>
      </div>

      <NotificationSettings />
    </div>
  );
}
