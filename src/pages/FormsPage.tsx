import { useState } from "react";
import { Plus, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormsTable, DeleteFormDialog } from "@/components/forms";
import { EmptyState } from "@/components/shared";
import { useForms } from "@/hooks/useForms";
import { Form } from "@/types/form";
import { useNavigate } from "react-router-dom";

export default function FormsPage() {
  const navigate = useNavigate();
  const { forms, loading, deleteForm, duplicateForm } = useForms();
  const [deleteTarget, setDeleteTarget] = useState<Form | null>(null);

  const handleCreate = () => {
    navigate("/forms/new");
  };

  const handleEdit = (form: Form) => {
    navigate(`/forms/${form.id}`);
  };

  const handleDuplicate = (form: Form) => {
    duplicateForm(form.id);
  };

  const handleDelete = (form: Form) => {
    setDeleteTarget(form);
  };

  const confirmDelete = () => {
    if (deleteTarget) {
      deleteForm(deleteTarget.id);
      setDeleteTarget(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Form Builder</h1>
          <p className="text-muted-foreground">
            Create and manage preset forms for clients
          </p>
        </div>
        <Button onClick={handleCreate}>
          <Plus className="mr-2 h-4 w-4" />
          New Form
        </Button>
      </div>

      {/* Content */}
      {forms.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No forms yet"
          description="Create your first form to get started"
          action={{
            label: "Create Form",
            onClick: handleCreate,
          }}
        />
      ) : (
        <FormsTable
          forms={forms}
          onEdit={handleEdit}
          onDuplicate={handleDuplicate}
          onDelete={handleDelete}
        />
      )}

      {/* Delete Dialog */}
      <DeleteFormDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        form={deleteTarget}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
