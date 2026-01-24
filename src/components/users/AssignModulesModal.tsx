import { useState } from "react";
import { Search, BookOpen, Check, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";

interface Module {
  id: string;
  title: string;
  category: string;
  duration: string;
  status: "published" | "draft" | "archived";
}

interface AssignModulesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userName: string;
  userId: string;
}

// Mock modules for selection
const availableModules: Module[] = [
  { id: "mod_001", title: "Fire Safety Basics", category: "Fire Safety", duration: "45 min", status: "published" },
  { id: "mod_002", title: "OSHA Hazard Communication", category: "OSHA", duration: "60 min", status: "published" },
  { id: "mod_003", title: "PPE Requirements", category: "Safety Equipment", duration: "30 min", status: "published" },
  { id: "mod_004", title: "Electrical Safety", category: "Electrical", duration: "50 min", status: "draft" },
  { id: "mod_005", title: "Ladder Safety 2026", category: "Fall Protection", duration: "35 min", status: "published" },
  { id: "mod_006", title: "Chemical Handling", category: "Hazmat", duration: "55 min", status: "published" },
  { id: "mod_007", title: "Confined Space Entry", category: "Safety Equipment", duration: "40 min", status: "published" },
  { id: "mod_008", title: "Emergency Response Plan", category: "Emergency", duration: "50 min", status: "published" },
];

export const AssignModulesModal = ({ open, onOpenChange, userName, userId }: AssignModulesModalProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedModules, setSelectedModules] = useState<Set<string>>(new Set());

  // Only show published modules
  const publishedModules = availableModules.filter((m) => m.status === "published");
  
  const filteredModules = publishedModules.filter((module) =>
    `${module.title} ${module.category}`.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleModule = (moduleId: string) => {
    const newSelected = new Set(selectedModules);
    if (newSelected.has(moduleId)) {
      newSelected.delete(moduleId);
    } else {
      newSelected.add(moduleId);
    }
    setSelectedModules(newSelected);
  };

  const toggleAll = () => {
    if (selectedModules.size === filteredModules.length) {
      setSelectedModules(new Set());
    } else {
      setSelectedModules(new Set(filteredModules.map((m) => m.id)));
    }
  };

  const handleAssign = () => {
    toast({
      title: "Modules assigned",
      description: `${selectedModules.size} module(s) have been assigned to ${userName}`,
    });
    setSelectedModules(new Set());
    setSearchQuery("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Assign Training Modules
          </DialogTitle>
          <DialogDescription>
            Select modules to assign to <span className="font-medium">{userName}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search modules..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {selectedModules.size > 0 && (
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="gap-1">
                <Check className="h-3 w-3" />
                {selectedModules.size} selected
              </Badge>
              <Button variant="ghost" size="sm" onClick={() => setSelectedModules(new Set())}>
                Clear
              </Button>
            </div>
          )}

          <div className="border rounded-lg">
            <div className="flex items-center gap-3 p-3 border-b bg-muted/50">
              <Checkbox
                checked={selectedModules.size === filteredModules.length && filteredModules.length > 0}
                onCheckedChange={toggleAll}
              />
              <span className="text-sm font-medium">Select all ({filteredModules.length})</span>
            </div>
            <ScrollArea className="h-64">
              {filteredModules.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  No modules found
                </div>
              ) : (
                filteredModules.map((module) => (
                  <div
                    key={module.id}
                    className="flex items-center gap-3 p-3 hover:bg-muted/50 cursor-pointer border-b last:border-b-0"
                    onClick={() => toggleModule(module.id)}
                  >
                    <Checkbox
                      checked={selectedModules.has(module.id)}
                      onCheckedChange={() => toggleModule(module.id)}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{module.title}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{module.category}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Play className="h-3 w-3" />
                          {module.duration}
                        </span>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {module.category}
                    </Badge>
                  </div>
                ))
              )}
            </ScrollArea>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleAssign} disabled={selectedModules.size === 0}>
            Assign {selectedModules.size > 0 && `(${selectedModules.size})`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
