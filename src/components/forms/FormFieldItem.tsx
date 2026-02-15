import { GripVertical, Trash2, Type, AlignLeft, Image, List, CircleDot, CheckSquare, ToggleLeft, SeparatorHorizontal, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { FormField, FormFieldType, FormFieldOption } from "@/types/form";

interface FormFieldItemProps {
  field: FormField;
  onUpdate: (id: string, updates: Partial<FormField>) => void;
  onDelete: (id: string) => void;
  dragHandleProps?: React.HTMLAttributes<HTMLDivElement>;
}

const fieldIcons: Record<FormFieldType, typeof Type> = {
  text: Type,
  textarea: AlignLeft,
  image: Image,
  select: List,
  radio: CircleDot,
  checkbox: CheckSquare,
  toggle: ToggleLeft,
  section: SeparatorHorizontal,
};

const fieldLabels: Record<FormFieldType, string> = {
  text: "Text Input",
  textarea: "Text Area",
  image: "Image Upload",
  select: "Dropdown",
  radio: "Radio Group",
  checkbox: "Checkbox",
  toggle: "Toggle",
  section: "Section Divider",
};

export function FormFieldItem({ field, onUpdate, onDelete, dragHandleProps }: FormFieldItemProps) {
  const Icon = fieldIcons[field.type];
  const hasOptions = field.type === "select" || field.type === "radio";
  const isSection = field.type === "section";

  const addOption = () => {
    const newOption: FormFieldOption = { id: crypto.randomUUID(), label: "" };
    onUpdate(field.id, { options: [...(field.options || []), newOption] });
  };

  const updateOption = (optionId: string, label: string) => {
    onUpdate(field.id, {
      options: (field.options || []).map((o) =>
        o.id === optionId ? { ...o, label } : o
      ),
    });
  };

  const removeOption = (optionId: string) => {
    onUpdate(field.id, {
      options: (field.options || []).filter((o) => o.id !== optionId),
    });
  };

  if (isSection) {
    return (
      <Card className="p-4 bg-muted/30 border-dashed">
        <div className="flex items-start gap-3">
          <div
            {...dragHandleProps}
            className="cursor-grab p-1 text-muted-foreground hover:text-foreground mt-1"
          >
            <GripVertical className="h-5 w-5" />
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <SeparatorHorizontal className="h-4 w-4 text-muted-foreground" />
              <Input
                value={field.label}
                onChange={(e) => onUpdate(field.id, { label: e.target.value })}
                placeholder="Section title (optional)"
                className="flex-1 border-none bg-transparent px-0 focus-visible:ring-0 font-medium"
              />
            </div>
            <Input
              value={field.description || ""}
              onChange={(e) => onUpdate(field.id, { description: e.target.value })}
              placeholder="Section description (optional)"
              className="border-none bg-transparent px-0 focus-visible:ring-0 text-sm text-muted-foreground"
            />
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-destructive mt-1"
            onClick={() => onDelete(field.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-4">
      <div className="flex items-start gap-3">
        <div
          {...dragHandleProps}
          className="cursor-grab p-1 text-muted-foreground hover:text-foreground"
        >
          <GripVertical className="h-5 w-5" />
        </div>

        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon className="h-4 w-4" />
            <span>{fieldLabels[field.type]}</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`label-${field.id}`}>Label</Label>
              <Input
                id={`label-${field.id}`}
                value={field.label}
                onChange={(e) => onUpdate(field.id, { label: e.target.value })}
                placeholder="Field label"
              />
            </div>

            {(field.type === "text" || field.type === "textarea") && (
              <div className="space-y-2">
                <Label htmlFor={`placeholder-${field.id}`}>Placeholder</Label>
                <Input
                  id={`placeholder-${field.id}`}
                  value={field.placeholder || ""}
                  onChange={(e) => onUpdate(field.id, { placeholder: e.target.value })}
                  placeholder="Placeholder text"
                />
              </div>
            )}
          </div>

          {hasOptions && (
            <div className="space-y-2">
              <Label>Options</Label>
              <div className="space-y-2">
                {(field.options || []).map((option) => (
                  <div key={option.id} className="flex items-center gap-2">
                    <Input
                      value={option.label}
                      onChange={(e) => updateOption(option.id, e.target.value)}
                      placeholder="Option label"
                      className="flex-1"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={() => removeOption(option.id)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
                <Button variant="outline" size="sm" onClick={addOption}>
                  <Plus className="mr-1 h-3 w-3" />
                  Add Option
                </Button>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2">
            <Switch
              id={`required-${field.id}`}
              checked={field.required}
              onCheckedChange={(checked) => onUpdate(field.id, { required: checked })}
            />
            <Label htmlFor={`required-${field.id}`} className="text-sm">
              Required field
            </Label>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:text-destructive"
          onClick={() => onDelete(field.id)}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}
