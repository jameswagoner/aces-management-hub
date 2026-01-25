import { useState } from "react";
import { Check, Upload, Image } from "lucide-react";
import { cn } from "@/lib/utils";
import { FileUploadZone } from "./FileUploadZone";

// Preset thumbnail images
const PRESET_THUMBNAILS = [
  {
    id: "safety-equipment",
    url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=225&fit=crop",
    alt: "Safety equipment and tools",
  },
  {
    id: "training-room",
    url: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=225&fit=crop",
    alt: "Training room setting",
  },
  {
    id: "industrial-worker",
    url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=225&fit=crop",
    alt: "Industrial work environment",
  },
  {
    id: "construction-site",
    url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=225&fit=crop",
    alt: "Construction site",
  },
  {
    id: "office-meeting",
    url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=225&fit=crop",
    alt: "Office meeting and collaboration",
  },
];

interface ThumbnailSelectorProps {
  selectedPreset?: string | null;
  customFile?: File | null;
  existingThumbnailUrl?: string;
  onPresetSelect: (presetId: string, url: string) => void;
  onCustomUpload: (file: File) => void;
  onRemove: () => void;
}

export function ThumbnailSelector({
  selectedPreset,
  customFile,
  existingThumbnailUrl,
  onPresetSelect,
  onCustomUpload,
  onRemove,
}: ThumbnailSelectorProps) {
  const [showUpload, setShowUpload] = useState(false);

  const handlePresetClick = (preset: typeof PRESET_THUMBNAILS[0]) => {
    setShowUpload(false);
    onPresetSelect(preset.id, preset.url);
  };

  const handleUploadClick = () => {
    setShowUpload(true);
    onRemove();
  };

  const handleFileSelect = (file: File) => {
    onCustomUpload(file);
  };

  const customPreviewUrl = customFile ? URL.createObjectURL(customFile) : null;

  return (
    <div className="space-y-3">
      {/* Preset thumbnails grid */}
      <div className="grid grid-cols-5 gap-2">
        {PRESET_THUMBNAILS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => handlePresetClick(preset)}
            className={cn(
              "relative aspect-video rounded-md overflow-hidden border-2 transition-all",
              "hover:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
              selectedPreset === preset.id
                ? "border-primary ring-2 ring-primary ring-offset-2"
                : "border-border"
            )}
          >
            <img
              src={preset.url}
              alt={preset.alt}
              className="w-full h-full object-cover"
            />
            {selectedPreset === preset.id && (
              <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                <div className="bg-primary rounded-full p-1">
                  <Check className="h-3 w-3 text-primary-foreground" />
                </div>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Custom upload option */}
      <div className="flex items-center gap-2">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs text-muted-foreground">or</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      {showUpload || customFile ? (
        <div className="space-y-2">
          {customFile ? (
            <div className="relative aspect-video w-32 rounded-md overflow-hidden border-2 border-primary">
              <img
                src={customPreviewUrl!}
                alt="Custom thumbnail"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                <div className="bg-primary rounded-full p-1">
                  <Check className="h-3 w-3 text-primary-foreground" />
                </div>
              </div>
            </div>
          ) : (
            <FileUploadZone
              accept=".jpg,.jpeg,.png,.webp"
              onFileSelect={handleFileSelect}
              onFileRemove={onRemove}
              selectedFile={customFile}
              label="Upload Custom Thumbnail"
              description="JPG, PNG, or WebP (recommended: 1280x720)"
              compact
            />
          )}
          {customFile && (
            <button
              type="button"
              onClick={() => {
                onRemove();
                setShowUpload(true);
              }}
              className="text-xs text-muted-foreground hover:text-foreground underline"
            >
              Choose different image
            </button>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={handleUploadClick}
          className={cn(
            "w-full flex items-center justify-center gap-2 py-3 px-4",
            "border-2 border-dashed rounded-lg transition-colors",
            "hover:border-primary/50 hover:bg-muted/50",
            "text-sm text-muted-foreground hover:text-foreground"
          )}
        >
          <Upload className="h-4 w-4" />
          Upload custom thumbnail
        </button>
      )}
    </div>
  );
}
