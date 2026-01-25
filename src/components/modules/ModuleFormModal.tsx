import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FileUploadZone } from "./FileUploadZone";
import { ThumbnailSelector } from "./ThumbnailSelector";
import { TrainingModule, ModuleCategory, ContentType } from "@/types/module";
import { Video, FileText, Loader2 } from "lucide-react";
import { Label } from "@/components/ui/label";

const moduleSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title must be less than 200 characters"),
  description: z.string().min(1, "Description is required").max(2000, "Description must be less than 2000 characters"),
  categoryId: z.string().min(1, "Category is required"),
  contentType: z.enum(["video", "pdf"]),
  isPublished: z.boolean(),
});

type ModuleFormValues = z.infer<typeof moduleSchema>;

interface ModuleFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  module?: TrainingModule | null;
  categories: ModuleCategory[];
  onSubmit: (data: ModuleFormValues & { file?: File; thumbnail?: File; thumbnailUrl?: string }, publish: boolean) => Promise<void>;
  isLoading?: boolean;
}

export function ModuleFormModal({
  open,
  onOpenChange,
  module,
  categories,
  onSubmit,
  isLoading = false,
}: ModuleFormModalProps) {
  const [contentFile, setContentFile] = useState<File | null>(null);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [selectedPresetThumbnail, setSelectedPresetThumbnail] = useState<string | null>(null);
  const [presetThumbnailUrl, setPresetThumbnailUrl] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const form = useForm<ModuleFormValues>({
    resolver: zodResolver(moduleSchema),
    defaultValues: {
      title: "",
      description: "",
      categoryId: "",
      contentType: "video",
      isPublished: false,
    },
  });

  const contentType = form.watch("contentType");

  useEffect(() => {
    if (module) {
      form.reset({
        title: module.title,
        description: module.description,
        categoryId: module.categoryId,
        contentType: module.contentType,
        isPublished: module.isPublished,
      });
    } else {
      form.reset({
        title: "",
        description: "",
        categoryId: "",
        contentType: "video",
        isPublished: false,
      });
    }
    setContentFile(null);
    setThumbnailFile(null);
    setSelectedPresetThumbnail(null);
    setPresetThumbnailUrl(null);
  }, [module, form, open]);

  const handleSubmit = async (publish: boolean) => {
    const isValid = await form.trigger();
    if (!isValid) return;

    const values = form.getValues();
    await onSubmit(
      {
        ...values,
        isPublished: publish,
        file: contentFile || undefined,
        thumbnail: thumbnailFile || undefined,
        thumbnailUrl: presetThumbnailUrl || undefined,
      },
      publish
    );
  };

  const activeCategories = categories.filter(c => c.isActive);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {module ? "Edit Module" : "Create Module"}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form className="space-y-6">
            {/* Content Type Selection */}
            <FormField
              control={form.control}
              name="contentType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Content Type</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                      className="flex gap-4"
                      disabled={!!module}
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="video" id="video" />
                        <Label htmlFor="video" className="flex items-center gap-2 cursor-pointer">
                          <Video className="h-4 w-4" />
                          Video
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="pdf" id="pdf" />
                        <Label htmlFor="pdf" className="flex items-center gap-2 cursor-pointer">
                          <FileText className="h-4 w-4" />
                          PDF
                        </Label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Title */}
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter module title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Description */}
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Enter module description"
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Category */}
            <FormField
              control={form.control}
              name="categoryId"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Category</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {activeCategories.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* File Upload */}
            <div className="space-y-2">
              <Label>
                {contentType === "video" ? "Video File" : "PDF File"}
                {!module && <span className="text-destructive">*</span>}
              </Label>
              <FileUploadZone
                accept={contentType === "video" ? ".mp4,.mov,.avi" : ".pdf"}
                onFileSelect={setContentFile}
                onFileRemove={() => setContentFile(null)}
                selectedFile={contentFile}
                uploadProgress={uploadProgress}
                label={contentType === "video" ? "Upload Video" : "Upload PDF"}
                description={
                  contentType === "video"
                    ? "Drag and drop or click to browse. Accepts MP4, MOV, AVI"
                    : "Drag and drop or click to browse. Accepts PDF only"
                }
              />
              {module?.fileName && !contentFile && (
                <p className="text-sm text-muted-foreground">
                  Current file: {module.fileName}
                </p>
              )}
            </div>

            {/* Thumbnail Selection (Video only) */}
            {contentType === "video" && (
              <div className="space-y-2">
                <Label>Thumbnail</Label>
                <ThumbnailSelector
                  selectedPreset={selectedPresetThumbnail}
                  customFile={thumbnailFile}
                  existingThumbnailUrl={module?.thumbnailUrl}
                  onPresetSelect={(presetId, url) => {
                    setSelectedPresetThumbnail(presetId);
                    setPresetThumbnailUrl(url);
                    setThumbnailFile(null);
                  }}
                  onCustomUpload={(file) => {
                    setThumbnailFile(file);
                    setSelectedPresetThumbnail(null);
                    setPresetThumbnailUrl(null);
                  }}
                  onRemove={() => {
                    setThumbnailFile(null);
                    setSelectedPresetThumbnail(null);
                    setPresetThumbnailUrl(null);
                  }}
                />
              </div>
            )}

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => handleSubmit(false)}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save Draft"
                )}
              </Button>
              <Button
                type="button"
                onClick={() => handleSubmit(true)}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Publishing...
                  </>
                ) : (
                  "Save & Publish"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
