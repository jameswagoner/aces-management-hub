import { FormField } from "@/types/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Upload, Eye } from "lucide-react";
import { Separator } from "@/components/ui/separator";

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
            {fields.map((field) => {
              if (field.type === "section") {
                return (
                  <div key={field.id} className="pt-2">
                    {field.label && (
                      <p className="text-sm font-semibold text-muted-foreground mb-1">
                        {field.label}
                      </p>
                    )}
                    {field.description && (
                      <p className="text-xs text-muted-foreground mb-2">
                        {field.description}
                      </p>
                    )}
                    <Separator />
                  </div>
                );
              }

              return (
                <div key={field.id} className="space-y-2">
                  <Label>
                    {field.label || "Untitled Field"}
                    {field.required && <span className="text-destructive ml-1">*</span>}
                  </Label>

                  {field.type === "text" && (
                    <Input placeholder={field.placeholder} disabled className="bg-muted/50" />
                  )}

                  {field.type === "textarea" && (
                    <Textarea placeholder={field.placeholder} disabled className="bg-muted/50 min-h-[100px]" />
                  )}

                  {field.type === "image" && (
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center bg-muted/50">
                      <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">Click to upload image</p>
                    </div>
                  )}

                  {field.type === "select" && (
                    <Select disabled>
                      <SelectTrigger className="bg-muted/50">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        {(field.options || []).map((opt) => (
                          <SelectItem key={opt.id} value={opt.id}>
                            {opt.label || "Untitled"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}

                  {field.type === "radio" && (
                    <RadioGroup disabled>
                      {(field.options || []).length === 0 ? (
                        <p className="text-xs text-muted-foreground">No options added</p>
                      ) : (
                        (field.options || []).map((opt) => (
                          <div key={opt.id} className="flex items-center space-x-2">
                            <RadioGroupItem value={opt.id} id={`preview-${opt.id}`} />
                            <Label htmlFor={`preview-${opt.id}`} className="text-sm font-normal">
                              {opt.label || "Untitled"}
                            </Label>
                          </div>
                        ))
                      )}
                    </RadioGroup>
                  )}

                  {field.type === "checkbox" && (
                    <div className="flex items-center space-x-2">
                      <Checkbox disabled />
                      <span className="text-sm text-muted-foreground">
                        {field.label || "Checkbox"}
                      </span>
                    </div>
                  )}

                  {field.type === "toggle" && (
                    <div className="flex items-center space-x-2">
                      <Switch disabled />
                      <span className="text-sm text-muted-foreground">
                        {field.label || "Toggle"}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}

            <Button className="w-full mt-4" disabled>
              Submit
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
