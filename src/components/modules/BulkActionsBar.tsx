import { CheckSquare, Eye, EyeOff, Trash2, RefreshCw, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface BulkActionsBarProps {
  selectedCount: number;
  onPublish: () => void;
  onUnpublish: () => void;
  onDelete: () => void;
  onRetryTranscoding: () => void;
  onClear: () => void;
  hasFailedTranscodings?: boolean;
}

export function BulkActionsBar({
  selectedCount,
  onPublish,
  onUnpublish,
  onDelete,
  onRetryTranscoding,
  onClear,
  hasFailedTranscodings = false,
}: BulkActionsBarProps) {
  if (selectedCount === 0) return null;

  return (
    <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg border">
      <div className="flex items-center gap-2">
        <CheckSquare className="h-4 w-4 text-primary" />
        <span className="text-sm font-medium">{selectedCount} selected</span>
      </div>

      <div className="flex-1" />

      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              Actions
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={onPublish}>
              <Eye className="mr-2 h-4 w-4" />
              Publish selected
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onUnpublish}>
              <EyeOff className="mr-2 h-4 w-4" />
              Unpublish selected
            </DropdownMenuItem>
            {hasFailedTranscodings && (
              <DropdownMenuItem onClick={onRetryTranscoding}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Retry failed transcodings
              </DropdownMenuItem>
            )}
            <DropdownMenuItem
              onClick={onDelete}
              className="text-destructive focus:text-destructive"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete selected
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button variant="ghost" size="sm" onClick={onClear}>
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
