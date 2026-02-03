import { Type, AlignLeft, Image } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormFieldType } from "@/types/form";

interface FieldTypeButtonProps {
  type: FormFieldType;
  onClick: (type: FormFieldType) => void;
}

const fieldConfig: Record<FormFieldType, { icon: typeof Type; label: string }> = {
  text: { icon: Type, label: "Text Input" },
  textarea: { icon: AlignLeft, label: "Text Area" },
  image: { icon: Image, label: "Image Upload" },
};

export function FieldTypeButton({ type, onClick }: FieldTypeButtonProps) {
  const config = fieldConfig[type];
  const Icon = config.icon;

  return (
    <Button
      variant="outline"
      className="flex flex-col items-center gap-2 h-auto py-4 px-6"
      onClick={() => onClick(type)}
    >
      <Icon className="h-5 w-5" />
      <span className="text-xs">{config.label}</span>
    </Button>
  );
}
