import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Play, FileText, Users, Clock, Calendar, Award, Plus, ToggleLeft, ToggleRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { AssignUsersModal } from "@/components/modules";
import { toast } from "@/hooks/use-toast";

// Mock module data - will be replaced with API
const mockModules = [
  { 
    id: "mod_001", 
    title: "Fire Safety Basics", 
    category: "Fire Safety", 
    duration: "45 min", 
    type: "video" as const,
    enabled: true,
    description: "Learn the fundamentals of fire safety in the workplace, including fire prevention, emergency procedures, and proper use of fire extinguishers.",
    thumbnail: "🔥", 
    assignedUsers: 234,
    completedUsers: 198,
    createdAt: "2024-06-15",
    updatedAt: "2025-01-10"
  },
  { 
    id: "mod_002", 
    title: "OSHA Hazard Communication", 
    category: "OSHA", 
    duration: "60 min", 
    type: "pdf" as const,
    enabled: true,
    description: "Comprehensive training on OSHA's Hazard Communication Standard (HazCom), covering chemical labeling, safety data sheets, and employee training requirements.",
    thumbnail: "⚠️", 
    assignedUsers: 189,
    completedUsers: 145,
    createdAt: "2024-05-20",
    updatedAt: "2025-01-05"
  },
  { 
    id: "mod_003", 
    title: "PPE Requirements", 
    category: "Safety Equipment", 
    duration: "30 min", 
    type: "video" as const,
    enabled: true,
    description: "Understanding personal protective equipment requirements, proper selection, use, and maintenance of PPE in various work environments.",
    thumbnail: "🦺", 
    assignedUsers: 312,
    completedUsers: 280,
    createdAt: "2024-04-10",
    updatedAt: "2024-12-20"
  },
  { 
    id: "mod_004", 
    title: "Electrical Safety", 
    category: "Electrical", 
    duration: "50 min", 
    type: "video" as const,
    enabled: false,
    description: "Essential electrical safety practices for non-electrical workers, including lockout/tagout procedures and recognizing electrical hazards.",
    thumbnail: "⚡", 
    assignedUsers: 0,
    completedUsers: 0,
    createdAt: "2025-01-08",
    updatedAt: "2025-01-08"
  },
  { 
    id: "mod_005", 
    title: "Ladder Safety 2026", 
    category: "Fall Protection", 
    duration: "35 min", 
    type: "pdf" as const,
    enabled: true,
    description: "Updated ladder safety guidelines for 2026, covering proper ladder selection, inspection, setup, and safe climbing techniques.",
    thumbnail: "🪜", 
    assignedUsers: 156,
    completedUsers: 120,
    createdAt: "2025-01-02",
    updatedAt: "2025-01-12"
  },
  { 
    id: "mod_006", 
    title: "Chemical Handling", 
    category: "Hazmat", 
    duration: "55 min", 
    type: "video" as const,
    enabled: false,
    description: "Safe handling, storage, and disposal of hazardous chemicals in the workplace, including spill response procedures.",
    thumbnail: "🧪", 
    assignedUsers: 98,
    completedUsers: 85,
    createdAt: "2024-03-15",
    updatedAt: "2024-11-30"
  },
];

// Mock assigned users for this module
const mockAssignedUsers = [
  { id: "usr_001", name: "John Smith", department: "Operations", status: "completed", completedDate: "2025-01-10", score: 95 },
  { id: "usr_002", name: "Sarah Johnson", department: "Engineering", status: "completed", completedDate: "2025-01-08", score: 88 },
  { id: "usr_003", name: "Mike Wilson", department: "Sales", status: "in_progress", progress: 60 },
  { id: "usr_004", name: "Emily Davis", department: "Marketing", status: "completed", completedDate: "2025-01-05", score: 100 },
  { id: "usr_005", name: "James Brown", department: "HR", status: "not_started" },
  { id: "usr_006", name: "Lisa Anderson", department: "Finance", status: "in_progress", progress: 25 },
];

const ModuleDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  
  const module = mockModules.find((m) => m.id === id);
  const [isEnabled, setIsEnabled] = useState(module?.enabled ?? false);

  if (!module) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <h2 className="text-xl font-semibold mb-2">Module not found</h2>
        <p className="text-muted-foreground mb-4">The module you're looking for doesn't exist.</p>
        <Button onClick={() => navigate("/modules")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Modules
        </Button>
      </div>
    );
  }

  const handleToggleEnabled = () => {
    const newState = !isEnabled;
    setIsEnabled(newState);
    toast({
      title: newState ? "Module enabled" : "Module disabled",
      description: newState 
        ? `${module.title} can now be assigned to users.`
        : `${module.title} is now disabled and cannot be assigned.`,
    });
  };

  const getStatusBadge = (status: string) => {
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

  const completionRate = module.assignedUsers > 0 
    ? Math.round((module.completedUsers / module.assignedUsers) * 100) 
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/modules")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">Module Details</h1>
          <p className="text-muted-foreground">View and manage training module</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              {isEnabled ? "Enabled" : "Disabled"}
            </span>
            <Switch checked={isEnabled} onCheckedChange={handleToggleEnabled} />
          </div>
          <Button onClick={() => setAssignModalOpen(true)} disabled={!isEnabled}>
            <Plus className="h-4 w-4 mr-2" />
            Assign Users
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Module Info Card */}
        <Card className="md:col-span-1">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <div className="h-24 w-24 rounded-xl bg-muted flex items-center justify-center text-5xl mb-4">
                {module.thumbnail}
              </div>
              <h2 className="text-xl font-semibold">{module.title}</h2>
              <p className="text-muted-foreground">{module.category}</p>
              <div className="flex items-center gap-2 mt-3">
                <Badge variant={isEnabled ? "default" : "secondary"}>
                  {isEnabled ? "Enabled" : "Disabled"}
                </Badge>
                <Badge variant="outline" className="gap-1">
                  {module.type === "video" ? (
                    <><Play className="h-3 w-3" /> Video</>
                  ) : (
                    <><FileText className="h-3 w-3" /> PDF</>
                  )}
                </Badge>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>Duration: {module.duration}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span>{module.assignedUsers} users assigned</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Award className="h-4 w-4 text-muted-foreground" />
                <span>{module.completedUsers} completions</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>Updated {new Date(module.updatedAt).toLocaleDateString()}</span>
              </div>
            </div>

            <Separator className="my-6" />

            <div>
              <h4 className="text-sm font-medium mb-2">Description</h4>
              <p className="text-sm text-muted-foreground">{module.description}</p>
            </div>
          </CardContent>
        </Card>

        {/* Assigned Users */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Assigned Users
              </span>
              <span className="text-sm font-normal text-muted-foreground">
                {completionRate}% completion rate
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Overall Progress</span>
                <span className="text-sm text-muted-foreground">
                  {module.completedUsers} of {module.assignedUsers} completed
                </span>
              </div>
              <Progress value={completionRate} className="h-3" />
            </div>

            <div className="space-y-3">
              {mockAssignedUsers.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => navigate(`/users/${user.id}`)}
                >
                  <div className="flex-1">
                    <p className="font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.department}</p>
                    {user.status === "completed" && (
                      <p className="text-xs text-muted-foreground">
                        Completed {user.completedDate} • Score: {user.score}%
                      </p>
                    )}
                    {user.status === "in_progress" && (
                      <div className="flex items-center gap-2 mt-1">
                        <Progress value={user.progress} className="h-1.5 w-24" />
                        <span className="text-xs text-muted-foreground">{user.progress}%</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    {user.status === "completed" && (
                      <Award className="h-4 w-4 text-success" />
                    )}
                    {getStatusBadge(user.status)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <AssignUsersModal
        open={assignModalOpen}
        onOpenChange={setAssignModalOpen}
        moduleId={module.id}
        moduleTitle={module.title}
      />
    </div>
  );
};

export default ModuleDetailsPage;