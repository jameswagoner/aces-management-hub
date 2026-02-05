 import { useState, useEffect } from "react";
 import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Trash2, Layers, Globe, Users, Upload, X } from "lucide-react";
 import { Button } from "@/components/ui/button";
 import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
 import { Input } from "@/components/ui/input";
 import { Label } from "@/components/ui/label";
 import { Textarea } from "@/components/ui/textarea";
 import { Switch } from "@/components/ui/switch";
 import { Badge } from "@/components/ui/badge";
import { FileUploadZone } from "@/components/modules/FileUploadZone";
 import { StepsBuilder, ClientAssignmentSelect } from "@/components/content";
 import { DeleteNewModuleDialog } from "@/components/newmodules";
 import { useNewModules } from "@/hooks/useNewModules";
 import { useVideos } from "@/hooks/useVideos";
 import { usePdfs } from "@/hooks/usePdfs";
 import { useClients } from "@/hooks/useClients";
 import { useToast } from "@/hooks/use-toast";
 
 const NewModuleDetailPage = () => {
   const { id } = useParams<{ id: string }>();
   const navigate = useNavigate();
   const { toast } = useToast();
   const { modules, getModule, updateModule, deleteModule } = useNewModules();
   const { videos } = useVideos();
   const { pdfs } = usePdfs();
   const { clients } = useClients();
 
   const module = getModule(id || "");
 
   const [title, setTitle] = useState("");
   const [description, setDescription] = useState("");
   const [isGlobal, setIsGlobal] = useState(true);
   const [isPublished, setIsPublished] = useState(false);
   const [steps, setSteps] = useState<{ steppable_type: 'Video' | 'Pdf'; steppable_id: string }[]>([]);
   const [clientIds, setClientIds] = useState<string[]>([]);
   const [showDelete, setShowDelete] = useState(false);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [isReplacingThumbnail, setIsReplacingThumbnail] = useState(false);
 
   useEffect(() => {
     if (module) {
       setTitle(module.title);
       setDescription(module.description || "");
       setIsGlobal(module.is_global);
       setIsPublished(module.is_published);
       setSteps(module.steps.map(s => ({ steppable_type: s.steppable_type, steppable_id: s.steppable_id })));
       setClientIds(module.client_ids || []);
     }
   }, [module]);
 
   if (!module) {
     return (
       <div className="flex h-96 items-center justify-center">
         <p className="text-muted-foreground">Module not found</p>
       </div>
     );
   }
 
   const handleSave = () => {
     updateModule(module.id, {
       title,
       description,
       is_global: isGlobal,
       is_published: isPublished,
       steps,
       client_ids: clientIds,
     });
 
     toast({
       title: "Module updated",
       description: `"${title}" has been saved.`,
     });
   };
 
   const handleDelete = () => {
     deleteModule(module.id);
     toast({
       title: "Module deleted",
       description: `"${module.title}" has been deleted.`,
     });
     navigate("/modules");
   };
 
   return (
     <div className="space-y-6">
       {/* Header */}
       <div className="flex items-center justify-between">
         <div className="flex items-center gap-4">
           <Button variant="ghost" size="icon" onClick={() => navigate("/modules")}>
             <ArrowLeft className="h-5 w-5" />
           </Button>
           <div>
             <h1 className="text-2xl font-bold">{module.title}</h1>
             <div className="flex items-center gap-2 mt-1">
               <Badge variant="secondary" className="gap-1">
                 <Layers className="h-3 w-3" />
                 {module.steps.length} steps
               </Badge>
               {module.is_global ? (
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
               {module.is_published ? (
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
                   placeholder="Enter module title..."
                 />
               </div>
               <div className="space-y-2">
                 <Label htmlFor="description">Description</Label>
                 <Textarea
                   id="description"
                   value={description}
                   onChange={(e) => setDescription(e.target.value)}
                   placeholder="Enter module description..."
                   rows={4}
                 />
               </div>
             </CardContent>
           </Card>
 
           {/* Steps Builder */}
           <Card>
             <CardHeader>
               <CardTitle>Learning Steps</CardTitle>
             </CardHeader>
             <CardContent>
               <StepsBuilder
                 steps={steps}
                 videos={videos}
                 pdfs={pdfs}
                 onChange={setSteps}
               />
             </CardContent>
           </Card>
         </div>
 
         {/* Sidebar */}
         <div className="space-y-6">
            {/* Thumbnail */}
            <Card>
              <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-base">Thumbnail</CardTitle>
                {(module.thumbnail_path || thumbnailFile) && !isReplacingThumbnail ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsReplacingThumbnail(true)}
                    className="h-8 text-xs"
                  >
                    <Upload className="mr-1 h-3 w-3" />
                    Replace
                  </Button>
                ) : isReplacingThumbnail ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setIsReplacingThumbnail(false);
                    }}
                    className="h-8 text-xs"
                  >
                    <X className="mr-1 h-3 w-3" />
                    Cancel
                  </Button>
                ) : null}
              </CardHeader>
              <CardContent>
                {thumbnailFile && !isReplacingThumbnail ? (
                  <img
                    src={URL.createObjectURL(thumbnailFile)}
                    alt="Thumbnail"
                    className="h-24 w-auto rounded-lg object-cover"
                  />
                ) : module.thumbnail_path && !isReplacingThumbnail ? (
                  <img
                    src={module.thumbnail_path}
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
       <DeleteNewModuleDialog
         open={showDelete}
         onOpenChange={setShowDelete}
         module={module}
         onConfirm={handleDelete}
       />
     </div>
   );
 };
 
 export default NewModuleDetailPage;