import { Clock, Loader2, CheckCircle, XCircle, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { TranscodingStatus as TranscodingStatusType, VideoOutput } from "@/types/module";
import { cn } from "@/lib/utils";

interface TranscodingStatusProps {
  status: TranscodingStatusType;
  progress?: number;
  outputs?: VideoOutput[];
  error?: string;
  onRetry?: () => void;
  compact?: boolean;
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) return "Stream";
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
}

export function TranscodingStatus({ 
  status, 
  progress = 0, 
  outputs, 
  error, 
  onRetry,
  compact = false 
}: TranscodingStatusProps) {
  if (status === "none") {
    return (
      <Badge variant="secondary" className="gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
        N/A
      </Badge>
    );
  }

  if (status === "pending") {
    return (
      <Badge variant="secondary" className="gap-1 bg-warning/10 text-warning border-warning/20">
        <Clock className="h-3 w-3" />
        Queued
      </Badge>
    );
  }

  if (status === "processing") {
    if (compact) {
      return (
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="gap-1 bg-primary/10 text-primary border-primary/20">
            <Loader2 className="h-3 w-3 animate-spin" />
            Processing
          </Badge>
          <span className="text-xs text-muted-foreground">{progress}%</span>
        </div>
      );
    }
    
    return (
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Loader2 className="h-4 w-4 animate-spin text-primary" />
          <span className="text-sm font-medium">Processing video... {progress}%</span>
        </div>
        <Progress value={progress} className="h-2" />
        <p className="text-xs text-muted-foreground">Generating quality variants...</p>
      </div>
    );
  }

  if (status === "completed") {
    if (compact) {
      return (
        <Badge variant="secondary" className="gap-1 bg-success/10 text-success border-success/20">
          <CheckCircle className="h-3 w-3" />
          Ready
        </Badge>
      );
    }

    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <CheckCircle className="h-4 w-4 text-success" />
          <span className="text-sm font-medium text-success">Ready</span>
        </div>
        {outputs && outputs.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {outputs.map((output) => (
              <Badge key={output.quality} variant="outline" className="gap-1">
                {output.quality}
                <span className="text-muted-foreground">({formatFileSize(output.fileSize)})</span>
              </Badge>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (status === "failed") {
    if (compact) {
      return (
        <div className="flex items-center gap-2">
          <Badge variant="destructive" className="gap-1">
            <XCircle className="h-3 w-3" />
            Failed
          </Badge>
          {onRetry && (
            <Button variant="ghost" size="sm" className="h-6 px-2" onClick={onRetry}>
              <RefreshCw className="h-3 w-3" />
            </Button>
          )}
        </div>
      );
    }

    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <XCircle className="h-4 w-4 text-destructive" />
          <span className="text-sm font-medium text-destructive">Processing Failed</span>
        </div>
        {error && (
          <p className="text-sm text-muted-foreground bg-destructive/5 p-3 rounded-lg border border-destructive/20">
            {error}
          </p>
        )}
        {onRetry && (
          <Button variant="outline" size="sm" onClick={onRetry} className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Retry Processing
          </Button>
        )}
      </div>
    );
  }

  return null;
}
