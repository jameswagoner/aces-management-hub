import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Pencil, Trash2, Video, FileText, Download, RefreshCw, Clock, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TranscodingStatus } from "@/components/modules";
import { useModules } from "@/hooks/useModules";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { useState } from "react";
import { DeleteModuleDialog, ModuleFormModal } from "@/components/modules";
import { ContentType } from "@/types/module";

function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B";
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
}

const ModuleDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { getModule, getCategory, categories, updateModule, deleteModule, retryTranscoding, isLoading } = useModules();
  
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  
  const module = id ? getModule(id) : undefined;
  const category = module ? getCategory(module.categoryId) : undefined;

  if (!module) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <h2 className="text-xl font-semibold">Module not found</h2>
        <p className="text-muted-foreground mb-4">The module you're looking for doesn't exist.</p>
        <Button onClick={() => navigate("/modules")}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Modules
        </Button>
      </div>
    );
  }

  const handleRetry = async () => {
    await retryTranscoding(module.id);
    toast({
      title: "Transcoding restarted",
      description: `"${module.title}" has been queued for processing.`,
    });
  };

  const handleDelete = async () => {
    await deleteModule(module.id);
    toast({
      title: "Module deleted",
      description: `"${module.title}" has been deleted.`,
    });
    navigate("/modules");
  };

  const handleFormSubmit = async (
    data: { title: string; description: string; categoryId: string; contentType: ContentType; isPublished: boolean },
    publish: boolean
  ) => {
    await updateModule(module.id, { ...data, isPublished: publish });
    toast({
      title: "Module updated",
      description: `"${data.title}" has been updated.`,
    });
    setIsEditOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/modules")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold">{module.title}</h1>
              {module.isPublished ? (
                <Badge className="bg-success/10 text-success border-success/20">Published</Badge>
              ) : (
                <Badge variant="secondary">Draft</Badge>
              )}
            </div>
            <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                {module.contentType === "video" ? (
                  <Video className="h-4 w-4" />
                ) : (
                  <FileText className="h-4 w-4" />
                )}
                {module.contentType === "video" ? "Video" : "PDF"}
              </span>
              {category && <span>{category.name}</span>}
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="destructive" onClick={() => setIsDeleteOpen(true)}>
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Preview */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Preview</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => setIsEditOpen(true)}>
                <Pencil className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              {module.contentType === "video" ? (
                module.transcodingStatus === "completed" ? (
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                    <video
                      controls
                      className="w-full h-full rounded-lg"
                      poster={module.thumbnailUrl}
                    >
                      <source src="#" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                ) : (
                  <div className="aspect-video bg-muted rounded-lg flex flex-col items-center justify-center gap-4">
                    <TranscodingStatus
                      status={module.transcodingStatus}
                      progress={module.transcodingProgress}
                      error={module.transcodingJobs?.[0]?.error}
                      onRetry={handleRetry}
                    />
                  </div>
                )
              ) : (
                <div className="aspect-video bg-muted rounded-lg flex flex-col items-center justify-center gap-4">
                  <FileText className="h-16 w-16 text-muted-foreground" />
                  <p className="text-muted-foreground">{module.fileName}</p>
                  {module.fileSize && (
                    <p className="text-sm text-muted-foreground">{formatFileSize(module.fileSize)}</p>
                  )}
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Download PDF
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Description */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Description</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => setIsEditOpen(true)}>
                <Pencil className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{module.description}</p>
            </CardContent>
          </Card>

          {/* Transcoding History (Video only) */}
          {module.contentType === "video" && module.transcodingJobs && module.transcodingJobs.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Transcoding History</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Status</TableHead>
                      <TableHead>Started</TableHead>
                      <TableHead>Completed</TableHead>
                      <TableHead>Error</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {module.transcodingJobs.map((job) => (
                      <TableRow key={job.id}>
                        <TableCell>
                          <TranscodingStatus status={job.status} compact />
                        </TableCell>
                        <TableCell>
                          {job.startedAt ? format(job.startedAt, "MMM d, yyyy h:mm a") : "-"}
                        </TableCell>
                        <TableCell>
                          {job.completedAt ? format(job.completedAt, "MMM d, yyyy h:mm a") : "-"}
                        </TableCell>
                        <TableCell>
                          {job.error ? (
                            <span className="text-destructive text-sm">{job.error}</span>
                          ) : (
                            "-"
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Thumbnail */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Thumbnail</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => setIsEditOpen(true)}>
                <Pencil className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              {module.thumbnailUrl ? (
                <img 
                  src={module.thumbnailUrl} 
                  alt={module.title}
                  className="w-full aspect-video object-cover rounded-md"
                />
              ) : (
                <div className="w-full aspect-video bg-muted rounded-md flex items-center justify-center">
                  <Video className="h-8 w-8 text-muted-foreground" />
                </div>
              )}
            </CardContent>
          </Card>

          {/* Details */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Details</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => setIsEditOpen(true)}>
                <Pencil className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Category</span>
                <Badge variant="outline">{category?.name || "Unknown"}</Badge>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Content Type</span>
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
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                {module.isPublished ? (
                  <Badge className="bg-success/10 text-success border-success/20">Published</Badge>
                ) : (
                  <Badge variant="secondary">Draft</Badge>
                )}
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  Created
                </span>
                <span className="text-sm">{format(module.createdAt, "MMM d, yyyy")}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  Updated
                </span>
                <span className="text-sm">{format(module.updatedAt, "MMM d, yyyy")}</span>
              </div>
            </CardContent>
          </Card>

          {/* Video Outputs */}
          {module.contentType === "video" && module.transcodingStatus === "completed" && module.videoOutputs && (
            <Card>
              <CardHeader>
                <CardTitle>Available Qualities</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {module.videoOutputs.map((output) => (
                  <div key={output.quality} className="flex items-center justify-between">
                    <Badge variant="outline">{output.quality}</Badge>
                    <span className="text-sm text-muted-foreground">
                      {formatFileSize(output.fileSize)}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Retry Button for Failed */}
          {module.transcodingStatus === "failed" && (
            <Button className="w-full" onClick={handleRetry}>
              <RefreshCw className="mr-2 h-4 w-4" />
              Retry Transcoding
            </Button>
          )}
        </div>
      </div>

      {/* Modals */}
      <ModuleFormModal
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        module={module}
        categories={categories}
        onSubmit={handleFormSubmit}
        isLoading={isLoading}
      />

      <DeleteModuleDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        module={module}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default ModuleDetailPage;
