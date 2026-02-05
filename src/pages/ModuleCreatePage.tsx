 import { useState } from "react";
 import { useNavigate } from "react-router-dom";
 import { ArrowLeft, Save, Send } from "lucide-react";
 import { Button } from "@/components/ui/button";
 import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
 import { Input } from "@/components/ui/input";
 import { Label } from "@/components/ui/label";
 import { Textarea } from "@/components/ui/textarea";
 import { Switch } from "@/components/ui/switch";
 import { StepsBuilder, ClientAssignmentSelect } from "@/components/content";
 import { useNewModules } from "@/hooks/useNewModules";
 import { useVideos } from "@/hooks/useVideos";
 import { usePdfs } from "@/hooks/usePdfs";
 import { useClients } from "@/hooks/useClients";
 import { useToast } from "@/hooks/use-toast";
 
 const ModuleCreatePage = () => {
   const navigate = useNavigate();
   const { toast } = useToast();
   const { createModule } = useNewModules();
   const { videos } = useVideos();
   const { pdfs } = usePdfs();
   const { clients } = useClients();
 
   const [title, setTitle] = useState("");
   const [description, setDescription] = useState("");
   const [isGlobal, setIsGlobal] = useState(true);
   const [isPublished, setIsPublished] = useState(false);
   const [steps, setSteps] = useState<{ steppable_type: 'Video' | 'Pdf'; steppable_id: string }[]>([]);
   const [clientIds, setClientIds] = useState<string[]>([]);
 
   const handleSubmit = (publish: boolean) => {
     if (!title.trim()) {
       toast({ title: "Error", description: "Title is required", variant: "destructive" });
       return;
     }
 
     createModule({
       title,
       description,
       is_global: isGlobal,
       is_published: publish,
       steps,
       client_ids: clientIds,
     });
 
     toast({
       title: publish ? "Module published" : "Module saved",
       description: `"${title}" has been created.`,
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
             <h1 className="text-2xl font-bold">Create Module</h1>
             <p className="text-muted-foreground">Build a learning path with videos and PDFs</p>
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
 
 export default ModuleCreatePage;