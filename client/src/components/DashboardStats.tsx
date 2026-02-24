import { Database, Clock, CheckCircle2, HardDrive } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: "up" | "down" | "neutral";
}

function StatCard({ title, value, subtitle, icon, trend }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold" data-testid={`stat-${title.toLowerCase().replace(/\s/g, '-')}`}>{value}</div>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
        )}
      </CardContent>
    </Card>
  );
}

interface DashboardStatsProps {
  repositories: number;
  lastBackup: string;
  healthPercentage: number;
  totalSize: string;
}

export function DashboardStats({ repositories, lastBackup, healthPercentage, totalSize }: DashboardStatsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Repositories"
        value={repositories.toString()}
        subtitle="Active backup destinations"
        icon={<Database className="h-4 w-4 text-muted-foreground" />}
      />
      <StatCard
        title="Last Backup"
        value={lastBackup}
        subtitle="Most recent completion"
        icon={<Clock className="h-4 w-4 text-muted-foreground" />}
      />
      <StatCard
        title="Health Status"
        value={`${healthPercentage}%`}
        subtitle="All repositories healthy"
        icon={<CheckCircle2 className="h-4 w-4 text-chart-2" />}
      />
      <StatCard
        title="Total Storage"
        value={totalSize}
        subtitle="Across all repositories"
        icon={<HardDrive className="h-4 w-4 text-muted-foreground" />}
      />
    </div>
  );
}
