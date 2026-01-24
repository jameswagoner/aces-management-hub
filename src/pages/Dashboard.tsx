import { Users, BookOpen, TrendingUp, AlertTriangle } from "lucide-react";
import {
  StatsCard,
  CompletionsChart,
  AlertsPanel,
  ActivityFeed,
  QuickActions,
} from "@/components/dashboard";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back to ACES Training Platform</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Users"
          value="1,284"
          icon={Users}
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard
          title="Active Modules"
          value="47"
          icon={BookOpen}
          trend={{ value: 8, isPositive: true }}
        />
        <StatsCard
          title="Completion Rate"
          value="87%"
          icon={TrendingUp}
          trend={{ value: 3, isPositive: true }}
          iconClassName="bg-success"
        />
        <StatsCard
          title="Overdue Count"
          value="23"
          icon={AlertTriangle}
          trend={{ value: 5, isPositive: false }}
          iconClassName="bg-destructive"
        />
      </div>

      {/* Charts Row */}
      <CompletionsChart />

      {/* Bottom Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AlertsPanel />
        </div>
        <QuickActions />
      </div>

      {/* Activity Feed */}
      <ActivityFeed />
    </div>
  );
};

export default Dashboard;
