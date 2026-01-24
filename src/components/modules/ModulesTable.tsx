import { Video, FileText, ArrowUpDown, Eye, Pencil, Trash2, MoreHorizontal, Image } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TranscodingStatus } from "./TranscodingStatus";
import { TrainingModule, ModuleCategory } from "@/types/module";
import { format } from "date-fns";

interface ModulesTableProps {
  modules: TrainingModule[];
  categories: ModuleCategory[];
  selectedRows: Set<string>;
  onToggleRow: (id: string) => void;
  onToggleAll: () => void;
  isAllSelected: boolean;
  sortColumn: string | null;
  sortDirection: "asc" | "desc";
  onSort: (column: string) => void;
  onView: (module: TrainingModule) => void;
  onEdit: (module: TrainingModule) => void;
  onDelete: (module: TrainingModule) => void;
  onRetryTranscoding: (module: TrainingModule) => void;
}

export function ModulesTable({
  modules,
  categories,
  selectedRows,
  onToggleRow,
  onToggleAll,
  isAllSelected,
  sortColumn,
  sortDirection,
  onSort,
  onView,
  onEdit,
  onDelete,
  onRetryTranscoding,
}: ModulesTableProps) {
  const getCategoryName = (categoryId: string) => {
    return categories.find(c => c.id === categoryId)?.name || "Unknown";
  };

  const SortableHeader = ({ column, children }: { column: string; children: React.ReactNode }) => (
    <Button
      variant="ghost"
      onClick={() => onSort(column)}
      className="h-auto p-0 font-medium hover:bg-transparent"
    >
      {children}
      <ArrowUpDown className="ml-2 h-4 w-4" />
    </Button>
  );

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-12">
            <Checkbox
              checked={isAllSelected}
              onCheckedChange={onToggleAll}
              aria-label="Select all"
            />
          </TableHead>
          <TableHead className="w-16">Thumbnail</TableHead>
          <TableHead>
            <SortableHeader column="title">Title</SortableHeader>
          </TableHead>
          <TableHead>
            <SortableHeader column="categoryId">Category</SortableHeader>
          </TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Transcoding</TableHead>
          <TableHead>
            <SortableHeader column="createdAt">Created</SortableHeader>
          </TableHead>
          <TableHead className="w-16">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {modules.length === 0 ? (
          <TableRow>
            <TableCell colSpan={9} className="h-32 text-center">
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <FileText className="h-8 w-8" />
                <p>No modules found</p>
              </div>
            </TableCell>
          </TableRow>
        ) : (
          modules.map((module) => (
            <TableRow 
              key={module.id} 
              data-state={selectedRows.has(module.id) ? "selected" : undefined}
              onClick={() => onView(module)}
              className="cursor-pointer"
            >
              <TableCell onClick={(e) => e.stopPropagation()}>
                <Checkbox
                  checked={selectedRows.has(module.id)}
                  onCheckedChange={() => onToggleRow(module.id)}
                  aria-label={`Select ${module.title}`}
                />
              </TableCell>
              <TableCell>
                <div className="h-10 w-14 rounded bg-muted flex items-center justify-center overflow-hidden">
                  {module.thumbnailUrl ? (
                    <img
                      src={module.thumbnailUrl}
                      alt={module.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Image className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
              </TableCell>
              <TableCell>
                <div>
                  <p className="font-medium">{module.title}</p>
                  <p className="text-xs text-muted-foreground line-clamp-1">
                    {module.description}
                  </p>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline">{getCategoryName(module.categoryId)}</Badge>
              </TableCell>
              <TableCell>
                <Badge variant="secondary" className="gap-1">
                  {module.contentType === "video" ? (
                    <>
                      <Video className="h-3 w-3" />
                      Video
                    </>
                  ) : (
                    <>
                      <FileText className="h-3 w-3" />
                      PDF
                    </>
                  )}
                </Badge>
              </TableCell>
              <TableCell>
                {module.isPublished ? (
                  <Badge className="bg-success/10 text-success border-success/20">
                    Published
                  </Badge>
                ) : (
                  <Badge variant="secondary">Draft</Badge>
                )}
              </TableCell>
              <TableCell>
                <TranscodingStatus
                  status={module.transcodingStatus}
                  progress={module.transcodingProgress}
                  outputs={module.videoOutputs}
                  error={module.transcodingJobs?.[0]?.error}
                  onRetry={() => onRetryTranscoding(module)}
                  compact
                />
              </TableCell>
              <TableCell>
                <span className="text-sm text-muted-foreground">
                  {format(module.createdAt, "MMM d, yyyy")}
                </span>
              </TableCell>
              <TableCell onClick={(e) => e.stopPropagation()}>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onView(module)}>
                      <Eye className="mr-2 h-4 w-4" />
                      View
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEdit(module)}>
                      <Pencil className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => onDelete(module)}
                      className="text-destructive focus:text-destructive"
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
