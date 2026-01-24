import { BookOpen, Video, AlertCircle, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ModuleStats as ModuleStatsType } from "@/types/module";

interface ModuleStatsProps {
  stats: ModuleStatsType;
}

export function ModuleStats({ stats }: ModuleStatsProps) {
  const statCards = [
    {
      title: "Total Modules",
      value: stats.totalModules,
      icon: BookOpen,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Videos Processing",
      value: stats.videosProcessing,
      icon: Video,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: "Failed Transcodings",
      value: stats.failedTranscodings,
      icon: AlertCircle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      title: "Published Modules",
      value: stats.publishedModules,
      icon: CheckCircle,
      color: "text-success",
      bgColor: "bg-success/10",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statCards.map((stat) => (
        <Card key={stat.title}>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
