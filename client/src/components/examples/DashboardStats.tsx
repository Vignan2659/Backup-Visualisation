import { DashboardStats } from "../DashboardStats";

export default function DashboardStatsExample() {
  return (
    <DashboardStats
      repositories={3}
      lastBackup="2 hours ago"
      healthPercentage={100}
      totalSize="256 GB"
    />
  );
}
