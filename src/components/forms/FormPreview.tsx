import { FormField } from "@/types/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Upload, Eye } from "lucide-react";

interface FormPreviewProps {
  name: string;
  fields: FormField[];
}

export function FormPreview({ name, fields }: FormPreviewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Eye className="h-4 w-4" />
          Preview
        </CardTitle>
      </CardHeader>
      <CardContent>
        {fields.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground text-sm">
            Add fields to see preview
          </div>
        ) : (
          <div className="space-y-4">
            {name && (
              <h3 className="font-semibold text-lg border-b pb-2">{name}</h3>
            )}
            {fields.map((field) => (
              <div key={field.id} className="space-y-2">
                <Label>
                  {field.label || "Untitled Field"}
                  {field.required && <span className="text-destructive ml-1">*</span>}
                </Label>

                {field.type === "text" && (
                  <Input
                    placeholder={field.placeholder}
                    disabled
                    className="bg-muted/50"
                  />
                )}

                {field.type === "textarea" && (
                  <Textarea
                    placeholder={field.placeholder}
                    disabled
                    className="bg-muted/50 min-h-[100px]"
                  />
                )}

                {field.type === "image" && (
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center bg-muted/50">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Click to upload image
                    </p>
                  </div>
                )}
              </div>
            ))}

            <Button className="w-full mt-4" disabled>
              Submit
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
