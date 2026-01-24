import { useState, useRef, useCallback } from "react";
import { Upload, File, X, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface FileUploadZoneProps {
  accept: string;
  maxSize?: number;
  onFileSelect: (file: File) => void;
  onFileRemove?: () => void;
  selectedFile?: File | null;
  uploadProgress?: number;
  isUploading?: boolean;
  label?: string;
  description?: string;
  compact?: boolean;
}

function formatFileSize(bytes: number): string {
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
}

export function FileUploadZone({
  accept,
  maxSize = 500 * 1024 * 1024, // 500MB default
  onFileSelect,
  onFileRemove,
  selectedFile,
  uploadProgress = 0,
  isUploading = false,
  label = "Upload File",
  description = "Drag and drop or click to browse",
  compact = false,
}: FileUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateFile = useCallback((file: File): boolean => {
    setError(null);
    
    const acceptedTypes = accept.split(",").map(t => t.trim());
    const fileExtension = `.${file.name.split(".").pop()?.toLowerCase()}`;
    const isValidType = acceptedTypes.some(type => 
      type === fileExtension || type === file.type || type === "*"
    );
    
    if (!isValidType) {
      setError(`Invalid file type. Accepted: ${accept}`);
      return false;
    }
    
    if (file.size > maxSize) {
      setError(`File too large. Maximum size: ${formatFileSize(maxSize)}`);
      return false;
    }
    
    return true;
  }, [accept, maxSize]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && validateFile(file)) {
      onFileSelect(file);
    }
  }, [validateFile, onFileSelect]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && validateFile(file)) {
      onFileSelect(file);
    }
  }, [validateFile, onFileSelect]);

  const handleClick = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const handleRemove = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onFileRemove?.();
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }, [onFileRemove]);

  if (selectedFile) {
    return (
      <div className={cn(
        "border-2 border-dashed rounded-lg p-4 bg-muted/30",
        compact ? "p-3" : "p-4"
      )}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <File className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{selectedFile.name}</p>
            <p className="text-xs text-muted-foreground">{formatFileSize(selectedFile.size)}</p>
          </div>
          {isUploading ? (
            <div className="flex items-center gap-2">
              <Progress value={uploadProgress} className="w-20 h-2" />
              <span className="text-xs text-muted-foreground">{uploadProgress}%</span>
            </div>
          ) : (
            <>
              <CheckCircle className="h-5 w-5 text-success" />
              {onFileRemove && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleRemove}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "border-2 border-dashed rounded-lg cursor-pointer transition-colors",
          "hover:border-primary/50 hover:bg-muted/50",
          isDragging && "border-primary bg-primary/5",
          error && "border-destructive",
          compact ? "p-4" : "p-8"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleInputChange}
          className="hidden"
        />
        <div className="flex flex-col items-center gap-2 text-center">
          <div className={cn(
            "flex items-center justify-center rounded-full bg-muted",
            compact ? "h-10 w-10" : "h-12 w-12"
          )}>
            <Upload className={cn("text-muted-foreground", compact ? "h-5 w-5" : "h-6 w-6")} />
          </div>
          <div>
            <p className={cn("font-medium", compact ? "text-sm" : "text-base")}>{label}</p>
            <p className="text-xs text-muted-foreground">{description}</p>
          </div>
        </div>
      </div>
      {error && (
        <p className="mt-2 text-sm text-destructive">{error}</p>
      )}
    </div>
  );
}
