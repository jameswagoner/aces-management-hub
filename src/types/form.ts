export type FormFieldType = "text" | "textarea" | "image";

export interface FormField {
  id: string;
  type: FormFieldType;
  label: string;
  placeholder?: string;
  required: boolean;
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
