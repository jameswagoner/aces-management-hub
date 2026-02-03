import { useState, useCallback, useEffect } from "react";
import { Form, FormData, FormField } from "@/types/form";
import { toast } from "@/hooks/use-toast";

const STORAGE_KEY = "forms";

function generateId(): string {
  return crypto.randomUUID();
}

function loadForms(): Form[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveForms(forms: Form[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(forms));
}

export function useForms() {
  const [forms, setForms] = useState<Form[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setForms(loadForms());
    setLoading(false);
  }, []);

  const createForm = useCallback((data: FormData): Form => {
    const now = new Date().toISOString();
    const newForm: Form = {
      id: generateId(),
      name: data.name,
      description: data.description || null,
      fields: data.fields,
      createdAt: now,
      updatedAt: now,
    };

    const updated = [...loadForms(), newForm];
    saveForms(updated);
    setForms(updated);

    toast({
      title: "Success",
      description: `Form "${newForm.name}" has been created`,
    });

    return newForm;
  }, []);

  const updateForm = useCallback((id: string, data: Partial<FormData>): Form | null => {
    const existingForms = loadForms();
    let updatedForm: Form | null = null;

    const updated = existingForms.map((form) => {
      if (form.id === id) {
        updatedForm = {
          ...form,
          ...data,
          updatedAt: new Date().toISOString(),
        };
        return updatedForm;
      }
      return form;
    });

    saveForms(updated);
    setForms(updated);

    toast({
      title: "Success",
      description: "Form has been updated",
    });

    return updatedForm;
  }, []);

  const deleteForm = useCallback((id: string): void => {
    const existingForms = loadForms();
    const form = existingForms.find((f) => f.id === id);
    const updated = existingForms.filter((f) => f.id !== id);

    saveForms(updated);
    setForms(updated);

    toast({
      title: "Deleted",
      description: `Form "${form?.name}" has been deleted`,
    });
  }, []);

  const getForm = useCallback((id: string): Form | undefined => {
    return forms.find((f) => f.id === id);
  }, [forms]);

  const duplicateForm = useCallback((id: string): Form | null => {
    const form = forms.find((f) => f.id === id);
    if (!form) return null;

    const now = new Date().toISOString();
    const newForm: Form = {
      id: generateId(),
      name: `${form.name} (Copy)`,
      description: form.description,
      fields: form.fields.map((field) => ({ ...field, id: generateId() })),
      createdAt: now,
      updatedAt: now,
    };

    const updated = [...loadForms(), newForm];
    saveForms(updated);
    setForms(updated);

    toast({
      title: "Success",
      description: `Form duplicated as "${newForm.name}"`,
    });

    return newForm;
  }, [forms]);

  return {
    forms,
    loading,
    createForm,
    updateForm,
    deleteForm,
    getForm,
    duplicateForm,
  };
}
