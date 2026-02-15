import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FormCanvas, FormPreview } from "@/components/forms";
import { useForms } from "@/hooks/useForms";
import { FormField, FormFieldType } from "@/types/form";

export default function FormBuilderPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getForm, createForm, updateForm } = useForms();

  const isNew = id === "new";
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [fields, setFields] = useState<FormField[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isNew && id) {
      const form = getForm(id);
      if (form) {
        setName(form.name);
        setDescription(form.description || "");
        setFields(form.fields);
      }
    }
  }, [id, isNew, getForm]);

  const handleAddField = (type: FormFieldType) => {
    const needsOptions = type === "select" || type === "radio";
    const newField: FormField = {
      id: crypto.randomUUID(),
      type,
      label: "",
      placeholder: "",
      required: false,
      ...(needsOptions && {
        options: [
          { id: crypto.randomUUID(), label: "Option 1" },
          { id: crypto.randomUUID(), label: "Option 2" },
        ],
      }),
    };
    setFields([...fields, newField]);
  };

  const handleUpdateField = (fieldId: string, updates: Partial<FormField>) => {
    setFields(fields.map((f) => (f.id === fieldId ? { ...f, ...updates } : f)));
  };

  const handleDeleteField = (fieldId: string) => {
    setFields(fields.filter((f) => f.id !== fieldId));
  };

  const handleReorderFields = (newFields: FormField[]) => {
    setFields(newFields);
  };

  const handleSave = () => {
    if (!name.trim()) {
      return;
    }

    setIsSaving(true);

    if (isNew) {
      createForm({ name, description, fields });
    } else if (id) {
      updateForm(id, { name, description, fields });
    }

    setIsSaving(false);
    navigate("/forms");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/forms")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">
              {isNew ? "Create Form" : "Edit Form"}
            </h1>
            <p className="text-muted-foreground">
              {isNew
                ? "Build a new form template"
                : "Modify your form template"}
            </p>
          </div>
        </div>
        <Button onClick={handleSave} disabled={!name.trim() || isSaving}>
          <Save className="mr-2 h-4 w-4" />
          {isSaving ? "Saving..." : "Save Form"}
        </Button>
      </div>

      {/* Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Form Settings & Canvas */}
        <div className="lg:col-span-2 space-y-6">
          {/* Form Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Form Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Form Name *</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter form name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Optional description"
                />
              </div>
            </CardContent>
          </Card>

          {/* Form Canvas */}
          <FormCanvas
            fields={fields}
            onAddField={handleAddField}
            onUpdateField={handleUpdateField}
            onDeleteField={handleDeleteField}
            onReorderFields={handleReorderFields}
          />
        </div>

        {/* Preview */}
        <div className="lg:col-span-1">
          <div className="sticky top-6">
            <FormPreview name={name} fields={fields} />
          </div>
        </div>
      </div>
    </div>
  );
}
