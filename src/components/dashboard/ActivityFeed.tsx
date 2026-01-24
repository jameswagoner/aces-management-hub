import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, UserPlus, BookOpen, Award, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const activities = [
  {
    id: 1,
    type: "completion",
    icon: CheckCircle,
    iconColor: "text-success",
    iconBg: "bg-success/10",
    title: "Training Completed",
    description: "John Smith completed 'Fire Safety Basics'",
    time: "5 minutes ago",
  },
  {
    id: 2,
    type: "new_user",
    icon: UserPlus,
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
    title: "New User Onboarded",
    description: "Emily Chen was added to Engineering team",
    time: "1 hour ago",
  },
  {
    id: 3,
    type: "module",
    icon: BookOpen,
    iconColor: "text-chart-4",
    iconBg: "bg-chart-4/10",
    title: "Module Published",
    description: "'Ladder Safety 2026' is now available",
    time: "2 hours ago",
  },
  {
    id: 4,
    type: "certificate",
    icon: Award,
    iconColor: "text-warning",
    iconBg: "bg-warning/10",
    title: "Certificate Issued",
    description: "Sarah Johnson earned OSHA certification",
    time: "3 hours ago",
  },
  {
    id: 5,
    type: "reminder",
    icon: Clock,
    iconColor: "text-muted-foreground",
    iconBg: "bg-muted",
    title: "Reminders Sent",
    description: "12 training reminders sent automatically",
    time: "5 hours ago",
  },
];

export function ActivityFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-4 p-4">
              <div className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                activity.iconBg
              )}>
                <activity.icon className={cn("h-5 w-5", activity.iconColor)} />
              </div>
              <div className="flex-1 space-y-1">
                <p className="font-medium text-sm">{activity.title}</p>
                <p className="text-sm text-muted-foreground">{activity.description}</p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
