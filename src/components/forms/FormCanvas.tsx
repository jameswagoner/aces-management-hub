import { FormField, FormFieldType } from "@/types/form";
import { FormFieldItem } from "./FormFieldItem";
import { FieldTypeButton } from "./FieldTypeButton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";

interface FormCanvasProps {
  fields: FormField[];
  onAddField: (type: FormFieldType) => void;
  onUpdateField: (id: string, updates: Partial<FormField>) => void;
  onDeleteField: (id: string) => void;
  onReorderFields: (fields: FormField[]) => void;
}

export function FormCanvas({
  fields,
  onAddField,
  onUpdateField,
  onDeleteField,
  onReorderFields,
}: FormCanvasProps) {
  const handleDragStart = (e: React.DragEvent, index: number) => {
    e.dataTransfer.setData("text/plain", index.toString());
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    const dragIndex = parseInt(e.dataTransfer.getData("text/plain"), 10);
    if (dragIndex === dropIndex) return;

    const newFields = [...fields];
    const [removed] = newFields.splice(dragIndex, 1);
    newFields.splice(dropIndex, 0, removed);
    onReorderFields(newFields);
  };

  return (
    <div className="space-y-6">
      {/* Field Type Buttons */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Add Field</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <FieldTypeButton type="text" onClick={onAddField} />
            <FieldTypeButton type="textarea" onClick={onAddField} />
            <FieldTypeButton type="select" onClick={onAddField} />
            <FieldTypeButton type="radio" onClick={onAddField} />
            <FieldTypeButton type="checkbox" onClick={onAddField} />
            <FieldTypeButton type="toggle" onClick={onAddField} />
            <FieldTypeButton type="image" onClick={onAddField} />
            <FieldTypeButton type="section" onClick={onAddField} />
          </div>
        </CardContent>
      </Card>

      {/* Fields List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Form Fields</CardTitle>
        </CardHeader>
        <CardContent>
          {fields.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
              <FileText className="h-12 w-12 mb-4 opacity-50" />
              <p className="text-sm">No fields added yet</p>
              <p className="text-xs mt-1">Click the buttons above to add form fields</p>
            </div>
          ) : (
            <div className="space-y-3">
              {fields.map((field, index) => (
                <div
                  key={field.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, index)}
                >
                  <FormFieldItem
                    field={field}
                    onUpdate={onUpdateField}
                    onDelete={onDeleteField}
                  />
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
