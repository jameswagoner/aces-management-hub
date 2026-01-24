import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Phone, Building, Calendar, BookOpen, Award, Edit, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { AssignModulesModal, EditUserModal } from "@/components/users";

// Mock user data - in real app would fetch by ID
const mockUsers = [
  { id: "usr_001", firstName: "John", lastName: "Smith", email: "john.smith@company.com", phone: "+1 555-0101", employeeId: "EMP001", department: "Operations", role: "Employee", status: "active" as const, completedModules: 12, totalModules: 15, hireDate: "2024-03-15" },
  { id: "usr_002", firstName: "Sarah", lastName: "Johnson", email: "sarah.j@company.com", phone: "+1 555-0102", employeeId: "EMP002", department: "Engineering", role: "Manager", status: "active" as const, completedModules: 8, totalModules: 10, hireDate: "2023-11-01" },
  { id: "usr_003", firstName: "Mike", lastName: "Wilson", email: "m.wilson@company.com", phone: "+1 555-0103", employeeId: "EMP003", department: "Sales", role: "Employee", status: "inactive" as const, completedModules: 5, totalModules: 12, hireDate: "2024-01-20" },
  { id: "usr_004", firstName: "Emily", lastName: "Davis", email: "emily.davis@company.com", phone: "+1 555-0104", employeeId: "EMP004", department: "Marketing", role: "Supervisor", status: "active" as const, completedModules: 10, totalModules: 10, hireDate: "2023-08-10" },
  { id: "usr_005", firstName: "James", lastName: "Brown", email: "james.b@company.com", phone: "+1 555-0105", employeeId: "EMP005", department: "HR", role: "Manager", status: "pending" as const, completedModules: 0, totalModules: 8, hireDate: "2026-01-05" },
  { id: "usr_006", firstName: "Lisa", lastName: "Anderson", email: "l.anderson@company.com", phone: "+1 555-0106", employeeId: "EMP006", department: "Finance", role: "Employee", status: "active" as const, completedModules: 7, totalModules: 9, hireDate: "2024-06-12" },
  { id: "usr_007", firstName: "Robert", lastName: "Taylor", email: "r.taylor@company.com", phone: "+1 555-0107", employeeId: "EMP007", department: "Operations", role: "Supervisor", status: "active" as const, completedModules: 14, totalModules: 15, hireDate: "2022-09-01" },
  { id: "usr_008", firstName: "Jennifer", lastName: "Martinez", email: "j.martinez@company.com", phone: "+1 555-0108", employeeId: "EMP008", department: "Engineering", role: "Employee", status: "active" as const, completedModules: 6, totalModules: 10, hireDate: "2024-04-18" },
];

const assignedModules = [
  { id: "mod_001", title: "Fire Safety Basics", status: "completed", completedDate: "2024-12-01", score: 95 },
  { id: "mod_002", title: "OSHA Hazard Communication", status: "completed", completedDate: "2024-12-10", score: 88 },
  { id: "mod_003", title: "PPE Requirements", status: "in_progress", progress: 60 },
  { id: "mod_004", title: "Electrical Safety", status: "not_started" },
  { id: "mod_005", title: "Ladder Safety 2026", status: "not_started" },
];

const UserDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);

  const user = mockUsers.find((u) => u.id === id);

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <h2 className="text-xl font-semibold mb-2">User not found</h2>
        <p className="text-muted-foreground mb-4">The user you're looking for doesn't exist.</p>
        <Button onClick={() => navigate("/users")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Users
        </Button>
      </div>
    );
  }

  const getStatusBadge = (status: "active" | "inactive" | "pending") => {
    const variants = {
      active: "bg-success/10 text-success border-success/20",
      inactive: "bg-muted text-muted-foreground border-muted",
      pending: "bg-warning/10 text-warning border-warning/20",
    };
    return (
      <Badge variant="outline" className={cn("capitalize", variants[status])}>
        {status}
      </Badge>
    );
  };

  const getModuleStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      completed: "bg-success/10 text-success border-success/20",
      in_progress: "bg-primary/10 text-primary border-primary/20",
      not_started: "bg-muted text-muted-foreground border-muted",
    };
    const labels: Record<string, string> = {
      completed: "Completed",
      in_progress: "In Progress",
      not_started: "Not Started",
    };
    return (
      <Badge variant="outline" className={cn(variants[status])}>
        {labels[status]}
      </Badge>
    );
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const progressPercent = Math.round((user.completedModules / user.totalModules) * 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/users")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">User Details</h1>
          <p className="text-muted-foreground">View and manage user information</p>
        </div>
        <Button onClick={() => setAssignModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Assign Training
        </Button>
        <Button variant="outline" onClick={() => setEditModalOpen(true)}>
          <Edit className="h-4 w-4 mr-2" />
          Edit User
        </Button>
      </div>

      <EditUserModal
        open={editModalOpen}
        onOpenChange={setEditModalOpen}
        user={user ? { ...user, completedModules: undefined, totalModules: undefined } as any : null}
      />

      <AssignModulesModal
        open={assignModalOpen}
        onOpenChange={setAssignModalOpen}
        userName={`${user.firstName} ${user.lastName}`}
        userId={user.id}
      />

      <div className="grid gap-6 md:grid-cols-3">
        {/* User Profile Card */}
        <Card className="md:col-span-1">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <Avatar className="h-20 w-20 mb-4">
                <AvatarFallback className="bg-primary/10 text-primary text-2xl">
                  {getInitials(user.firstName, user.lastName)}
                </AvatarFallback>
              </Avatar>
              <h2 className="text-xl font-semibold">
                {user.firstName} {user.lastName}
              </h2>
              <p className="text-muted-foreground">{user.role}</p>
              <div className="mt-2">{getStatusBadge(user.status)}</div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{user.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{user.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Building className="h-4 w-4 text-muted-foreground" />
                <span>{user.department}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>Hired {new Date(user.hireDate).toLocaleDateString()}</span>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="text-sm text-muted-foreground">
              Employee ID: <span className="font-medium text-foreground">{user.employeeId}</span>
            </div>
          </CardContent>
        </Card>

        {/* Training Progress */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Training Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Overall Completion</span>
                <span className="text-sm text-muted-foreground">
                  {user.completedModules} of {user.totalModules} modules
                </span>
              </div>
              <Progress value={progressPercent} className="h-3" />
              <p className="text-right text-sm text-muted-foreground mt-1">{progressPercent}%</p>
            </div>

            <div className="space-y-3">
              {assignedModules.map((module) => (
                <div
                  key={module.id}
                  className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-1">
                    <p className="font-medium">{module.title}</p>
                    {module.status === "completed" && (
                      <p className="text-xs text-muted-foreground">
                        Completed {module.completedDate} • Score: {module.score}%
                      </p>
                    )}
                    {module.status === "in_progress" && (
                      <div className="flex items-center gap-2 mt-1">
                        <Progress value={module.progress} className="h-1.5 w-24" />
                        <span className="text-xs text-muted-foreground">{module.progress}%</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    {module.status === "completed" && (
                      <Award className="h-4 w-4 text-success" />
                    )}
                    {getModuleStatusBadge(module.status)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UserDetailsPage;
