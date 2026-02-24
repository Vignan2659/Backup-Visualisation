import { useState } from "react";
import { Bell, Webhook, MessageSquare } from "lucide-react";
import { SiDiscord, SiSlack } from "react-icons/si";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function NotificationSettings() {
  const [settings, setSettings] = useState({
    webhook: {
      enabled: false,
      url: "",
    },
    discord: {
      enabled: false,
      webhookUrl: "",
    },
    slack: {
      enabled: false,
      webhookUrl: "",
    },
  });

  const handleTest = (type: string) => {
    console.log(`Testing ${type} notification...`);
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Webhook className="h-5 w-5" />
            Custom Webhook
          </CardTitle>
          <CardDescription>
            Send backup notifications to a custom webhook endpoint
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="webhook-enabled">Enable Webhook</Label>
            <Switch
              id="webhook-enabled"
              checked={settings.webhook.enabled}
              onCheckedChange={(enabled) =>
                setSettings({ ...settings, webhook: { ...settings.webhook, enabled } })
              }
              data-testid="switch-webhook"
            />
          </div>
          {settings.webhook.enabled && (
            <>
              <div className="space-y-2">
                <Label htmlFor="webhook-url">Webhook URL</Label>
                <Input
                  id="webhook-url"
                  placeholder="https://api.example.com/webhook"
                  value={settings.webhook.url}
                  onChange={(e) =>
                    setSettings({ ...settings, webhook: { ...settings.webhook, url: e.target.value } })
                  }
                  data-testid="input-webhook-url"
                />
              </div>
              <Button
                variant="outline"
                onClick={() => handleTest("webhook")}
                data-testid="button-test-webhook"
              >
                Test Webhook
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <SiDiscord className="h-5 w-5" />
            Discord
          </CardTitle>
          <CardDescription>
            Send backup status updates to Discord channel
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="discord-enabled">Enable Discord</Label>
            <Switch
              id="discord-enabled"
              checked={settings.discord.enabled}
              onCheckedChange={(enabled) =>
                setSettings({ ...settings, discord: { ...settings.discord, enabled } })
              }
              data-testid="switch-discord"
            />
          </div>
          {settings.discord.enabled && (
            <>
              <div className="space-y-2">
                <Label htmlFor="discord-url">Discord Webhook URL</Label>
                <Input
                  id="discord-url"
                  placeholder="https://discord.com/api/webhooks/..."
                  value={settings.discord.webhookUrl}
                  onChange={(e) =>
                    setSettings({ ...settings, discord: { ...settings.discord, webhookUrl: e.target.value } })
                  }
                  data-testid="input-discord-url"
                />
              </div>
              <Button
                variant="outline"
                onClick={() => handleTest("Discord")}
                data-testid="button-test-discord"
              >
                Test Discord
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <SiSlack className="h-5 w-5" />
            Slack
          </CardTitle>
          <CardDescription>
            Post backup notifications to Slack workspace
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="slack-enabled">Enable Slack</Label>
            <Switch
              id="slack-enabled"
              checked={settings.slack.enabled}
              onCheckedChange={(enabled) =>
                setSettings({ ...settings, slack: { ...settings.slack, enabled } })
              }
              data-testid="switch-slack"
            />
          </div>
          {settings.slack.enabled && (
            <>
              <div className="space-y-2">
                <Label htmlFor="slack-url">Slack Webhook URL</Label>
                <Input
                  id="slack-url"
                  placeholder="https://hooks.slack.com/services/..."
                  value={settings.slack.webhookUrl}
                  onChange={(e) =>
                    setSettings({ ...settings, slack: { ...settings.slack, webhookUrl: e.target.value } })
                  }
                  data-testid="input-slack-url"
                />
              </div>
              <Button
                variant="outline"
                onClick={() => handleTest("Slack")}
                data-testid="button-test-slack"
              >
                Test Slack
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
