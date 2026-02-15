export type FormFieldType = "text" | "textarea" | "image" | "select" | "radio" | "checkbox" | "toggle" | "section";

export interface FormFieldOption {
  id: string;
  label: string;
}

export interface FormField {
  id: string;
  type: FormFieldType;
  label: string;
  placeholder?: string;
  required: boolean;
  options?: FormFieldOption[];
  description?: string;
}

export interface Form {
  id: string;
  name: string;
  description: string | null;
  fields: FormField[];
  createdAt: string;
  updatedAt: string;
}

export interface FormData {
  name: string;
  description?: string;
  fields: FormField[];
}
