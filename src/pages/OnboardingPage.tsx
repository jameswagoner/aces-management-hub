import { UserPlus, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

const stats = [
  { label: "Pending", value: 8, icon: Clock, color: "text-warning" },
  { label: "In Progress", value: 12, icon: AlertCircle, color: "text-primary" },
  { label: "Completed", value: 45, icon: CheckCircle, color: "text-success" },
];

const newHires = [
  { name: "Emily Chen", hireDate: "Jan 10, 2026", progress: 75, status: "in_progress" },
  { name: "James Brown", hireDate: "Jan 5, 2026", progress: 30, status: "in_progress" },
  { name: "Anna Lee", hireDate: "Jan 12, 2026", progress: 0, status: "pending" },
];

const OnboardingPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">HR Onboarding</h1>
          <p className="text-muted-foreground">Manage new hire training and documentation</p>
        </div>
        <Button><UserPlus className="h-4 w-4 mr-2" />Add New Hire</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6 flex items-center gap-4">
              <stat.icon className={`h-10 w-10 ${stat.color}`} />
              <div><p className="text-sm text-muted-foreground">{stat.label}</p><p className="text-2xl font-bold">{stat.value}</p></div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle>New Hires</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Hire Date</TableHead><TableHead>Progress</TableHead><TableHead>Status</TableHead><TableHead>Actions</TableHead></TableRow></TableHeader>
            <TableBody>
              {newHires.map((hire, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{hire.name}</TableCell>
                  <TableCell>{hire.hireDate}</TableCell>
                  <TableCell><div className="flex items-center gap-2"><Progress value={hire.progress} className="w-20 h-2" /><span className="text-sm">{hire.progress}%</span></div></TableCell>
                  <TableCell><Badge variant={hire.status === "pending" ? "secondary" : "default"}>{hire.status}</Badge></TableCell>
                  <TableCell><Button size="sm" variant="outline">View</Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default OnboardingPage;
