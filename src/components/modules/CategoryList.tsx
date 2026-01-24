import { useState } from "react";
import { Pencil, GripVertical, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ModuleCategory } from "@/types/module";
import * as LucideIcons from "lucide-react";

interface CategoryListProps {
  categories: ModuleCategory[];
  onUpdate: (id: string, data: Partial<ModuleCategory>) => void;
  onReorder: (categories: ModuleCategory[]) => void;
}

export function CategoryList({ categories, onUpdate, onReorder }: CategoryListProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const getIcon = (iconName: string) => {
    const Icon = (LucideIcons as any)[iconName] || LucideIcons.Folder;
    return Icon;
  };

  const handleEdit = (category: ModuleCategory) => {
    setEditingId(category.id);
    setEditName(category.name);
    setEditDescription(category.description || "");
  };

  const handleSave = (id: string) => {
    onUpdate(id, { name: editName, description: editDescription });
    setEditingId(null);
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditName("");
    setEditDescription("");
  };

  const handleToggleActive = (category: ModuleCategory) => {
    onUpdate(category.id, { isActive: !category.isActive });
  };

  return (
    <div className="space-y-3">
      {categories.map((category) => {
        const Icon = getIcon(category.icon);
        const isEditing = editingId === category.id;

        return (
          <Card key={category.id} className={!category.isActive ? "opacity-60" : ""}>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="cursor-grab text-muted-foreground hover:text-foreground">
                  <GripVertical className="h-5 w-5" />
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>

                <div className="flex-1 min-w-0">
                  {isEditing ? (
                    <div className="space-y-2">
                      <Input
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        placeholder="Category name"
                        className="h-8"
                      />
                      <Input
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        placeholder="Description (optional)"
                        className="h-8"
                      />
                    </div>
                  ) : (
                    <div>
                      <p className="font-medium">{category.name}</p>
                      {category.description && (
                        <p className="text-sm text-muted-foreground">{category.description}</p>
                      )}
                    </div>
                  )}
                </div>

                <Badge variant="secondary" className="shrink-0">
                  {category.moduleCount} modules
                </Badge>

                <div className="flex items-center gap-2">
                  {isEditing ? (
                    <>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleSave(category.id)}
                      >
                        <Check className="h-4 w-4 text-success" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={handleCancel}
                      >
                        <X className="h-4 w-4 text-destructive" />
                      </Button>
                    </>
                  ) : (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleEdit(category)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  )}

                  <Switch
                    checked={category.isActive}
                    onCheckedChange={() => handleToggleActive(category)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
