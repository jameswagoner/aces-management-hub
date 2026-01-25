import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ThumbnailSelector } from "./ThumbnailSelector";
import { useState } from "react";

interface ThumbnailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentThumbnailUrl?: string;
  onSave: (thumbnailUrl?: string, thumbnailFile?: File) => void;
}

export function ThumbnailModal({
  open,
  onOpenChange,
  currentThumbnailUrl,
  onSave,
}: ThumbnailModalProps) {
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);
  const [presetUrl, setPresetUrl] = useState<string | null>(null);
  const [customFile, setCustomFile] = useState<File | null>(null);

  const handleSave = () => {
    if (customFile) {
      onSave(undefined, customFile);
    } else if (presetUrl) {
      onSave(presetUrl, undefined);
    }
    onOpenChange(false);
  };

  const handleCancel = () => {
    setSelectedPreset(null);
    setPresetUrl(null);
    setCustomFile(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Select Thumbnail</DialogTitle>
        </DialogHeader>
        
        <ThumbnailSelector
          selectedPreset={selectedPreset}
          customFile={customFile}
          existingThumbnailUrl={currentThumbnailUrl}
          onPresetSelect={(id, url) => {
            setSelectedPreset(id);
            setPresetUrl(url);
            setCustomFile(null);
          }}
          onCustomUpload={(file) => {
            setCustomFile(file);
            setSelectedPreset(null);
            setPresetUrl(null);
          }}
          onRemove={() => {
            setCustomFile(null);
            setSelectedPreset(null);
            setPresetUrl(null);
          }}
        />

        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button 
            onClick={handleSave}
            disabled={!selectedPreset && !customFile}
          >
            Save Thumbnail
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
