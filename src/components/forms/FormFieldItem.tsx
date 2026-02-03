import { GripVertical, Trash2, Type, AlignLeft, Image } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { FormField, FormFieldType } from "@/types/form";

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
};

const fieldLabels: Record<FormFieldType, string> = {
  text: "Text Input",
  textarea: "Text Area",
  image: "Image Upload",
};

export function FormFieldItem({ field, onUpdate, onDelete, dragHandleProps }: FormFieldItemProps) {
  const Icon = fieldIcons[field.type];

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

            {field.type !== "image" && (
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
