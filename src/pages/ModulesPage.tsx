import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MoreHorizontal, Edit, Archive, Users, Play, FileText, Power, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { FilterSelect } from "@/components/shared";
import { AssignUsersModal } from "@/components/modules";
import { toast } from "@/hooks/use-toast";

interface Module {
  id: string;
  title: string;
  category: string;
  duration: string;
  type: "video" | "pdf";
  enabled: boolean;
  thumbnail: string;
  assignedUsers: number;
}

const initialModules: Module[] = [
  { id: "mod_001", title: "Fire Safety Basics", category: "Fire Safety", duration: "45 min", type: "video", enabled: true, thumbnail: "🔥", assignedUsers: 234 },
  { id: "mod_002", title: "OSHA Hazard Communication", category: "OSHA", duration: "60 min", type: "pdf", enabled: true, thumbnail: "⚠️", assignedUsers: 189 },
  { id: "mod_003", title: "PPE Requirements", category: "Safety Equipment", duration: "30 min", type: "video", enabled: true, thumbnail: "🦺", assignedUsers: 312 },
  { id: "mod_004", title: "Electrical Safety", category: "Electrical", duration: "50 min", type: "video", enabled: false, thumbnail: "⚡", assignedUsers: 0 },
  { id: "mod_005", title: "Ladder Safety 2026", category: "Fall Protection", duration: "35 min", type: "pdf", enabled: true, thumbnail: "🪜", assignedUsers: 156 },
  { id: "mod_006", title: "Chemical Handling", category: "Hazmat", duration: "55 min", type: "video", enabled: false, thumbnail: "🧪", assignedUsers: 98 },
  { id: "mod_007", title: "Confined Space Entry", category: "Safety Equipment", duration: "40 min", type: "video", enabled: true, thumbnail: "🚧", assignedUsers: 145 },
  { id: "mod_008", title: "Emergency Response Plan", category: "Emergency", duration: "50 min", type: "pdf", enabled: true, thumbnail: "🚨", assignedUsers: 267 },
  { id: "mod_009", title: "Forklift Operation", category: "Equipment", duration: "65 min", type: "video", enabled: true, thumbnail: "🚜", assignedUsers: 89 },
  { id: "mod_010", title: "Hearing Conservation", category: "Health", duration: "25 min", type: "pdf", enabled: true, thumbnail: "👂", assignedUsers: 178 },
  { id: "mod_011", title: "Lockout/Tagout Procedures", category: "Electrical", duration: "45 min", type: "video", enabled: true, thumbnail: "🔒", assignedUsers: 203 },
  { id: "mod_012", title: "Respiratory Protection", category: "Health", duration: "40 min", type: "video", enabled: false, thumbnail: "😷", assignedUsers: 0 },
];

const categories = [
  { value: "fire-safety", label: "Fire Safety" },
  { value: "osha", label: "OSHA" },
  { value: "safety-equipment", label: "Safety Equipment" },
  { value: "electrical", label: "Electrical" },
  { value: "fall-protection", label: "Fall Protection" },
];

const ModulesPage = () => {
  const navigate = useNavigate();
  const [modules, setModules] = useState<Module[]>(initialModules);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [enabledFilter, setEnabledFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedModule, setSelectedModule] = useState<{ id: string; title: string } | null>(null);

  const itemsPerPage = 6;

  const openAssignModal = (moduleId: string, moduleTitle: string) => {
    setSelectedModule({ id: moduleId, title: moduleTitle });
    setAssignModalOpen(true);
  };

  const toggleModuleEnabled = (moduleId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setModules((prev) =>
      prev.map((m) => {
        if (m.id === moduleId) {
          const newEnabled = !m.enabled;
          toast({
            title: newEnabled ? "Module enabled" : "Module disabled",
            description: newEnabled
              ? `${m.title} can now be assigned to users.`
              : `${m.title} is now disabled.`,
          });
          return { ...m, enabled: newEnabled };
        }
        return m;
      })
    );
  };

  const filteredModules = modules.filter((m) => {
    if (searchQuery && !m.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (enabledFilter === "enabled" && !m.enabled) return false;
    if (enabledFilter === "disabled" && m.enabled) return false;
    return true;
  });

  const totalPages = Math.ceil(filteredModules.length / itemsPerPage);
  const paginatedModules = filteredModules.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset to page 1 when filters change
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleEnabledFilterChange = (value: string) => {
    setEnabledFilter(value);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Training Modules</h1>
        <p className="text-muted-foreground">Manage training content and assignments</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search modules..." value={searchQuery} onChange={(e) => handleSearchChange(e.target.value)} className="pl-10" />
        </div>
        <FilterSelect value={categoryFilter} onChange={setCategoryFilter} options={categories} placeholder="Category" className="w-40" />
        <FilterSelect 
          value={enabledFilter} 
          onChange={handleEnabledFilterChange} 
          options={[
            { value: "enabled", label: "Enabled" }, 
            { value: "disabled", label: "Disabled" }
          ]} 
          placeholder="Status" 
          className="w-36" 
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {paginatedModules.map((module) => (
          <Card 
            key={module.id} 
            className="overflow-hidden cursor-pointer transition-all hover:shadow-md"
            onClick={() => navigate(`/modules/${module.id}`)}
          >
            <div className="h-32 bg-muted flex items-center justify-center text-5xl">{module.thumbnail}</div>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold truncate">{module.title}</h3>
                  <p className="text-sm text-muted-foreground">{module.category}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="gap-1 text-xs">
                    {module.type === "video" ? (
                      <><Play className="h-3 w-3" /> Video</>
                    ) : (
                      <><FileText className="h-3 w-3" /> PDF</>
                    )}
                  </Badge>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                {module.type === "video" && (
                  <span className="flex items-center gap-1"><Play className="h-3 w-3" />{module.duration}</span>
                )}
                <span className="flex items-center gap-1"><Users className="h-3 w-3" />{module.assignedUsers} users</span>
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 flex justify-between">
              <Button
                variant={module.enabled ? "outline" : "default"}
                size="sm"
                onClick={(e) => toggleModuleEnabled(module.id, e)}
              >
                <Power className="h-4 w-4 mr-1" />
                {module.enabled ? "Disable" : "Enable"}
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem 
                    disabled={!module.enabled}
                    onClick={(e) => {
                      e.stopPropagation();
                      openAssignModal(module.id, module.title);
                    }}
                  >
                    <Users className="h-4 w-4 mr-2" />Assign Users
                  </DropdownMenuItem>
                  <DropdownMenuItem><Edit className="h-4 w-4 mr-2" />Edit</DropdownMenuItem>
                  <DropdownMenuItem><Archive className="h-4 w-4 mr-2" />Archive</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t pt-4">
          <p className="text-sm text-muted-foreground">
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredModules.length)} of {filteredModules.length} modules
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  className="w-8 h-8 p-0"
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </Button>
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      )}

      {selectedModule && (
        <AssignUsersModal
          open={assignModalOpen}
          onOpenChange={setAssignModalOpen}
          moduleId={selectedModule.id}
          moduleTitle={selectedModule.title}
        />
      )}
    </div>
  );
};

export default ModulesPage;
