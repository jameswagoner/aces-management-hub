 import { useState, useEffect } from "react";
 import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Trash2, Video, Globe, Users, Upload, X, Play } from "lucide-react";
 import { Button } from "@/components/ui/button";
 import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
 import { Input } from "@/components/ui/input";
 import { Label } from "@/components/ui/label";
 import { Textarea } from "@/components/ui/textarea";
 import { Switch } from "@/components/ui/switch";
 import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
 import { FileUploadZone } from "@/components/modules/FileUploadZone";
 import { QuestionEditor, ClientAssignmentSelect } from "@/components/content";
 import { DeleteVideoDialog } from "@/components/videos";
 import { useVideos } from "@/hooks/useVideos";
 import { useClients } from "@/hooks/useClients";
 import { useToast } from "@/hooks/use-toast";
 import { Question, TranscodingStatus } from "@/types/video";
 
 const statusConfig: Record<TranscodingStatus, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
   pending: { label: "Pending", variant: "outline" },
   processing: { label: "Processing", variant: "secondary" },
   completed: { label: "Completed", variant: "default" },
   failed: { label: "Failed", variant: "destructive" },
 };
 
 const VideoDetailPage = () => {
   const { id } = useParams<{ id: string }>();
   const navigate = useNavigate();
   const { toast } = useToast();
   const { videos, getVideo, updateVideo, deleteVideo, retryTranscoding } = useVideos();
   const { clients } = useClients();
 
   const video = getVideo(id || "");
 
   const [title, setTitle] = useState("");
   const [description, setDescription] = useState("");
   const [isGlobal, setIsGlobal] = useState(true);
   const [isPublished, setIsPublished] = useState(false);
   const [questions, setQuestions] = useState<Question[]>([]);
   const [clientIds, setClientIds] = useState<string[]>([]);
   const [videoFile, setVideoFile] = useState<File | null>(null);
   const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
   const [showDelete, setShowDelete] = useState(false);
  const [isReplacingVideo, setIsReplacingVideo] = useState(false);
  const [isReplacingThumbnail, setIsReplacingThumbnail] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
 
   useEffect(() => {
     if (video) {
       setTitle(video.title);
       setDescription(video.description || "");
       setIsGlobal(video.is_global);
       setIsPublished(video.is_published);
       setQuestions(video.questions || []);
       setClientIds(video.client_ids || []);
     }
   }, [video]);
 
   if (!video) {
     return (
       <div className="flex h-96 items-center justify-center">
         <p className="text-muted-foreground">Video not found</p>
       </div>
     );
   }
 
   const handleSave = () => {
     updateVideo(video.id, {
       title,
       description,
       is_global: isGlobal,
       is_published: isPublished,
       questions,
       client_ids: clientIds,
     });
 
     toast({
       title: "Video updated",
       description: `"${title}" has been saved.`,
     });
   };
 
   const handleDelete = () => {
     deleteVideo(video.id);
     toast({
       title: "Video deleted",
       description: `"${video.title}" has been deleted.`,
     });
     navigate("/videos");
   };
 
   const handleRetryTranscoding = () => {
     retryTranscoding(video.id);
     toast({
       title: "Transcoding restarted",
       description: `"${video.title}" has been queued for processing.`,
     });
   };
 
   const status = statusConfig[video.transcoding_status];
 
   return (
     <div className="space-y-6">
       {/* Header */}
       <div className="flex items-center justify-between">
         <div className="flex items-center gap-4">
           <Button variant="ghost" size="icon" onClick={() => navigate("/videos")}>
             <ArrowLeft className="h-5 w-5" />
           </Button>
           <div>
             <h1 className="text-2xl font-bold">{video.title}</h1>
             <div className="flex items-center gap-2 mt-1">
               <Badge variant={status.variant}>{status.label}</Badge>
               {video.is_global ? (
                 <Badge variant="outline" className="gap-1">
                   <Globe className="h-3 w-3" />
                   Global
                 </Badge>
               ) : (
                 <Badge variant="outline" className="gap-1">
                   <Users className="h-3 w-3" />
                   Client-specific
                 </Badge>
               )}
               {video.is_published ? (
                 <Badge className="bg-success/10 text-success border-success/20">Published</Badge>
               ) : (
                 <Badge variant="secondary">Draft</Badge>
               )}
             </div>
           </div>
         </div>
         <div className="flex items-center gap-2">
           <Button variant="outline" onClick={() => setShowDelete(true)}>
             <Trash2 className="mr-2 h-4 w-4" />
             Delete
           </Button>
           <Button onClick={handleSave}>
             <Save className="mr-2 h-4 w-4" />
             Save Changes
           </Button>
         </div>
       </div>
 
       <div className="grid gap-6 lg:grid-cols-3">
         {/* Main Content */}
         <div className="space-y-6 lg:col-span-2">
            {/* Basic Info */}
           <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
             </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter video title..."
                 />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Enter video description..."
                    rows={4}
                  />
                </div>
             </CardContent>
           </Card>
 
           {/* Q&A */}
           <Card>
             <CardHeader>
               <CardTitle>Quiz Questions</CardTitle>
             </CardHeader>
             <CardContent>
               <QuestionEditor questions={questions} onChange={setQuestions} />
             </CardContent>
           </Card>
         </div>
 
         {/* Sidebar */}
         <div className="space-y-6">
            {/* Video */}
            <Card>
              <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-base">Video</CardTitle>
                <div className="flex items-center gap-2">
                  {video.transcoding_status === 'failed' && (
                    <Button variant="outline" size="sm" onClick={handleRetryTranscoding} className="h-8 text-xs">
                      Retry
                    </Button>
                  )}
                  {video.video_path && !isReplacingVideo && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsReplacingVideo(true)}
                      className="h-8 text-xs"
                    >
                      <Upload className="mr-1 h-3 w-3" />
                      Replace
                    </Button>
                  )}
                  {isReplacingVideo && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setIsReplacingVideo(false);
                        setVideoFile(null);
                      }}
                      className="h-8 text-xs"
                    >
                      <X className="mr-1 h-3 w-3" />
                      Cancel
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {video.video_path && !isReplacingVideo ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 rounded-lg border bg-muted/50 p-3">
                      <Video className="h-8 w-8 text-muted-foreground shrink-0" />
                      <p className="text-sm text-muted-foreground truncate flex-1">{video.video_path}</p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowPreview(true)}
                      className="w-full"
                    >
                      <Play className="mr-2 h-4 w-4" />
                      Preview Video
                    </Button>
                  </div>
                ) : (
                  <FileUploadZone
                    accept=".mp4,.mov,.avi,.webm"
                    onFileSelect={(file) => {
                      setVideoFile(file);
                      setIsReplacingVideo(false);
                    }}
                    onFileRemove={() => {
                      setVideoFile(null);
                    }}
                    selectedFile={videoFile}
                    label="Upload Video"
                    description="MP4, MOV, AVI, or WebM (max 500MB)"
                    compact
                  />
                )}
              </CardContent>
            </Card>

            {/* Thumbnail */}
            <Card>
              <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-base">Thumbnail</CardTitle>
                {video.thumbnail_path && !isReplacingThumbnail && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsReplacingThumbnail(true)}
                    className="h-8 text-xs"
                  >
                    <Upload className="mr-1 h-3 w-3" />
                    Replace
                  </Button>
                )}
                {isReplacingThumbnail && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setIsReplacingThumbnail(false);
                      setThumbnailFile(null);
                    }}
                    className="h-8 text-xs"
                  >
                    <X className="mr-1 h-3 w-3" />
                    Cancel
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                {video.thumbnail_path && !isReplacingThumbnail ? (
                  <img
                    src={video.thumbnail_path}
                    alt="Thumbnail"
                    className="h-24 w-auto rounded-lg object-cover"
                  />
                ) : (
                  <FileUploadZone
                    accept=".jpg,.jpeg,.png,.webp"
                    maxSize={5 * 1024 * 1024}
                    onFileSelect={(file) => {
                      setThumbnailFile(file);
                      setIsReplacingThumbnail(false);
                    }}
                    onFileRemove={() => {
                      setThumbnailFile(null);
                    }}
                    selectedFile={thumbnailFile}
                    label="Upload Thumbnail"
                    description="JPG, PNG, or WebP (max 5MB)"
                    compact
                  />
                )}
              </CardContent>
            </Card>

           {/* Settings */}
           <Card>
             <CardHeader>
               <CardTitle>Settings</CardTitle>
             </CardHeader>
             <CardContent className="space-y-6">
               <div className="flex items-center justify-between">
                 <div className="space-y-0.5">
                   <Label>Global</Label>
                   <p className="text-sm text-muted-foreground">Available to all clients</p>
                 </div>
                 <Switch checked={isGlobal} onCheckedChange={setIsGlobal} />
               </div>
 
               <div className="flex items-center justify-between">
                 <div className="space-y-0.5">
                   <Label>Published</Label>
                   <p className="text-sm text-muted-foreground">Visible to users</p>
                 </div>
                 <Switch checked={isPublished} onCheckedChange={setIsPublished} />
               </div>
             </CardContent>
           </Card>
 
           {/* Client Assignment */}
           {!isGlobal && (
             <Card>
               <CardHeader>
                 <CardTitle>Client Assignment</CardTitle>
               </CardHeader>
               <CardContent>
                 <ClientAssignmentSelect
                   clients={clients}
                   selectedIds={clientIds}
                   onChange={setClientIds}
                 />
               </CardContent>
             </Card>
           )}
         </div>
       </div>
 
       {/* Delete Dialog */}
       <DeleteVideoDialog
         open={showDelete}
         onOpenChange={setShowDelete}
         video={video}
         onConfirm={handleDelete}
       />

        {/* Video Preview Modal */}
        <Dialog open={showPreview} onOpenChange={setShowPreview}>
          <DialogContent className="max-w-4xl p-0 overflow-hidden">
            <DialogHeader className="p-4 pb-0">
              <DialogTitle>{video.title}</DialogTitle>
            </DialogHeader>
            <div className="p-4 pt-2">
              {video.video_path ? (
                <video
                  src={video.video_path}
                  controls
                  autoPlay
                  className="w-full rounded-lg aspect-video bg-black"
                >
                  Your browser does not support the video tag.
                </video>
              ) : (
                <div className="flex items-center justify-center aspect-video bg-muted rounded-lg">
                  <p className="text-muted-foreground">No video available</p>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
     </div>
   );
 };
 
 export default VideoDetailPage;