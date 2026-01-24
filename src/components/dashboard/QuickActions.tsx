import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserPlus, BookOpen, FileText } from "lucide-react";
import { Link } from "react-router-dom";

const actions = [
  {
    title: "Assign Training",
    description: "Assign modules to users or groups",
    icon: BookOpen,
    href: "/modules",
    variant: "default" as const,
  },
  {
    title: "Add User",
    description: "Create a new user account",
    icon: UserPlus,
    href: "/users",
    variant: "outline" as const,
  },
  {
    title: "Generate Report",
    description: "Create compliance reports",
    icon: FileText,
    href: "/reports",
    variant: "outline" as const,
  },
];

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {actions.map((action) => (
          <Button
            key={action.title}
            variant={action.variant}
            className="w-full justify-start h-auto py-3"
            asChild
          >
            <Link to={action.href}>
              <div className="flex items-center gap-3">
                <action.icon className="h-5 w-5" />
                <div className="text-left">
                  <p className="font-semibold">{action.title}</p>
                  <p className={`text-xs font-normal ${
                    action.variant === "default" 
                      ? "text-primary-foreground/80" 
                      : "text-foreground/70"
                  }`}>
                    {action.description}
                  </p>
                </div>
              </div>
            </Link>
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
