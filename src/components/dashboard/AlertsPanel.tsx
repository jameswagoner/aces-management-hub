import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Send, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const overdueItems = [
  {
    id: 1,
    userName: "John Smith",
    userId: "usr_001",
    module: "Fire Safety Basics",
    dueDate: "Jan 5, 2026",
    daysOverdue: 7,
  },
  {
    id: 2,
    userName: "Sarah Johnson",
    userId: "usr_002",
    module: "OSHA Hazard Communication",
    dueDate: "Jan 8, 2026",
    daysOverdue: 4,
  },
  {
    id: 3,
    userName: "Mike Wilson",
    userId: "usr_003",
    module: "PPE Requirements",
    dueDate: "Jan 10, 2026",
    daysOverdue: 2,
  },
  {
    id: 4,
    userName: "Emily Davis",
    userId: "usr_004",
    module: "Electrical Safety",
    dueDate: "Jan 11, 2026",
    daysOverdue: 1,
  },
];

export function AlertsPanel() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-warning" />
          <CardTitle className="text-lg font-semibold">Overdue Training</CardTitle>
        </div>
        <Badge variant="destructive" className="font-medium">
          {overdueItems.length} overdue
        </Badge>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y">
          {overdueItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4">
              <div className="space-y-1">
                <Link 
                  to={`/users/${item.userId}`}
                  className="font-medium hover:text-primary transition-colors"
                >
                  {item.userName}
                </Link>
                <p className="text-sm text-muted-foreground">{item.module}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>Due: {item.dueDate}</span>
                  <Badge variant="outline" className="text-destructive border-destructive/30">
                    {item.daysOverdue}d overdue
                  </Badge>
                </div>
              </div>
              <Button size="sm" variant="outline">
                <Send className="h-4 w-4 mr-1" />
                Remind
              </Button>
            </div>
          ))}
        </div>
        <div className="border-t p-4">
          <Button variant="ghost" className="w-full" asChild>
            <Link to="/compliance">View all overdue training →</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
