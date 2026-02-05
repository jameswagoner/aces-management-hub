 import { useState } from "react";
 import { useNavigate } from "react-router-dom";
 import { ArrowLeft, Save, Send } from "lucide-react";
 import { Button } from "@/components/ui/button";
 import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
 import { Input } from "@/components/ui/input";
 import { Label } from "@/components/ui/label";
 import { Textarea } from "@/components/ui/textarea";
 import { Switch } from "@/components/ui/switch";
 import { FileUploadZone } from "@/components/modules/FileUploadZone";
 import { QuestionEditor, ClientAssignmentSelect } from "@/components/content";
 import { useVideos } from "@/hooks/useVideos";
 import { useClients } from "@/hooks/useClients";
 import { useToast } from "@/hooks/use-toast";
 import { Question } from "@/types/video";
 
 const VideoCreatePage = () => {
   const navigate = useNavigate();
   const { toast } = useToast();
   const { createVideo } = useVideos();
   const { clients } = useClients();
 
   const [title, setTitle] = useState("");
   const [description, setDescription] = useState("");
   const [isGlobal, setIsGlobal] = useState(true);
   const [isPublished, setIsPublished] = useState(false);
   const [questions, setQuestions] = useState<Question[]>([]);
   const [clientIds, setClientIds] = useState<string[]>([]);
   const [videoFile, setVideoFile] = useState<File | null>(null);
   const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
 
   const handleSubmit = (publish: boolean) => {
     if (!title.trim()) {
       toast({ title: "Error", description: "Title is required", variant: "destructive" });
       return;
     }
 
     createVideo({
       title,
       description,
       is_global: isGlobal,
       is_published: publish,
       questions,
       client_ids: clientIds,
       video: videoFile || undefined,
       thumbnail: thumbnailFile || undefined,
     });
 
     toast({
       title: publish ? "Video published" : "Video saved",
       description: videoFile ? "Video uploaded, transcoding started." : `"${title}" has been created.`,
     });
 
     navigate("/videos");
   };
 
   return (
     <div className="space-y-6">
       {/* Header */}
       <div className="flex items-center justify-between">
         <div className="flex items-center gap-4">
           <Button variant="ghost" size="icon" onClick={() => navigate("/videos")}>
             <ArrowLeft className="h-5 w-5" />
           </Button>
           <div>
             <h1 className="text-2xl font-bold">Create Video</h1>
             <p className="text-muted-foreground">Add a new video to the library</p>
           </div>
         </div>
         <div className="flex items-center gap-2">
           <Button variant="outline" onClick={() => handleSubmit(false)}>
             <Save className="mr-2 h-4 w-4" />
             Save Draft
           </Button>
           <Button onClick={() => handleSubmit(true)}>
             <Send className="mr-2 h-4 w-4" />
             Publish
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
 
           {/* Video Upload */}
           <Card>
             <CardHeader>
               <CardTitle>Video File</CardTitle>
             </CardHeader>
             <CardContent>
               <FileUploadZone
                 accept=".mp4,.mov,.avi,.webm"
                 onFileSelect={setVideoFile}
                 onFileRemove={() => setVideoFile(null)}
                 selectedFile={videoFile}
                 label="Upload Video"
                 description="MP4, MOV, AVI, or WebM (max 500MB)"
               />
             </CardContent>
           </Card>
 
           {/* Thumbnail */}
           <Card>
             <CardHeader>
               <CardTitle>Thumbnail</CardTitle>
             </CardHeader>
             <CardContent>
               <FileUploadZone
                 accept=".jpg,.jpeg,.png,.webp"
                 maxSize={5 * 1024 * 1024}
                 onFileSelect={setThumbnailFile}
                 onFileRemove={() => setThumbnailFile(null)}
                 selectedFile={thumbnailFile}
                 label="Upload Thumbnail"
                 description="JPG, PNG, or WebP (max 5MB)"
                 compact
               />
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
     </div>
   );
 };
 
 export default VideoCreatePage;