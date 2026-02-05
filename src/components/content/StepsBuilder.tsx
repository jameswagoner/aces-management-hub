 import { useState } from "react";
 import { Plus, Trash2, GripVertical, Video, FileText, Search } from "lucide-react";
 import { Button } from "@/components/ui/button";
 import { Label } from "@/components/ui/label";
 import { Input } from "@/components/ui/input";
 import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
 } from "@/components/ui/dialog";
 import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
 import { ScrollArea } from "@/components/ui/scroll-area";
 import { Video as VideoType } from "@/types/video";
 import { Pdf } from "@/types/pdf";
 
 interface Step {
   steppable_type: 'Video' | 'Pdf';
   steppable_id: string;
 }
 
 interface StepWithContent extends Step {
   content: VideoType | Pdf;
 }
 
 interface StepsBuilderProps {
   steps: Step[];
   videos: VideoType[];
   pdfs: Pdf[];
   onChange: (steps: Step[]) => void;
 }
 
 export function StepsBuilder({ steps, videos, pdfs, onChange }: StepsBuilderProps) {
   const [isPickerOpen, setIsPickerOpen] = useState(false);
   const [searchQuery, setSearchQuery] = useState("");
   const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
 
   // Resolve steps with their content
   const stepsWithContent: StepWithContent[] = steps.map((step) => {
     const content = step.steppable_type === 'Video'
       ? videos.find(v => v.id === step.steppable_id)
       : pdfs.find(p => p.id === step.steppable_id);
     return { ...step, content: content! };
   }).filter(step => step.content);
 
   const addStep = (type: 'Video' | 'Pdf', id: string) => {
     // Don't add duplicates
     if (steps.some(s => s.steppable_type === type && s.steppable_id === id)) {
       return;
     }
     onChange([...steps, { steppable_type: type, steppable_id: id }]);
     setIsPickerOpen(false);
   };
 
   const removeStep = (index: number) => {
     onChange(steps.filter((_, i) => i !== index));
   };
 
   const handleDragStart = (index: number) => {
     setDraggedIndex(index);
   };
 
   const handleDragOver = (e: React.DragEvent, index: number) => {
     e.preventDefault();
     if (draggedIndex === null || draggedIndex === index) return;
 
     const newSteps = [...steps];
     const draggedItem = newSteps[draggedIndex];
     newSteps.splice(draggedIndex, 1);
     newSteps.splice(index, 0, draggedItem);
     onChange(newSteps);
     setDraggedIndex(index);
   };
 
   const handleDragEnd = () => {
     setDraggedIndex(null);
   };
 
   const filteredVideos = videos.filter(v => 
     v.title.toLowerCase().includes(searchQuery.toLowerCase())
   );
 
   const filteredPdfs = pdfs.filter(p => 
     p.title.toLowerCase().includes(searchQuery.toLowerCase())
   );
 
   const isSelected = (type: 'Video' | 'Pdf', id: string) => 
     steps.some(s => s.steppable_type === type && s.steppable_id === id);
 
   return (
     <div className="space-y-4">
       <div className="flex items-center justify-between">
         <Label className="text-base font-medium">Steps</Label>
         <Button type="button" variant="outline" size="sm" onClick={() => setIsPickerOpen(true)}>
           <Plus className="mr-2 h-4 w-4" />
           Add Step
         </Button>
       </div>
 
       {stepsWithContent.length === 0 ? (
         <div className="rounded-lg border-2 border-dashed p-6 text-center text-muted-foreground">
           <p>No steps added yet</p>
           <p className="text-sm">Click "Add Step" to add videos or PDFs to this module</p>
         </div>
       ) : (
         <div className="space-y-2">
           {stepsWithContent.map((step, index) => (
             <div
               key={`${step.steppable_type}-${step.steppable_id}`}
               draggable
               onDragStart={() => handleDragStart(index)}
               onDragOver={(e) => handleDragOver(e, index)}
               onDragEnd={handleDragEnd}
               className={`flex items-center gap-3 rounded-lg border bg-card p-3 transition-colors ${
                 draggedIndex === index ? 'opacity-50' : ''
               }`}
             >
               <GripVertical className="h-4 w-4 cursor-grab text-muted-foreground" />
               <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                 {index + 1}
               </span>
               <div className="flex h-10 w-10 items-center justify-center rounded bg-muted">
                 {step.steppable_type === 'Video' ? (
                   <Video className="h-5 w-5 text-primary" />
                 ) : (
                   <FileText className="h-5 w-5 text-destructive" />
                 )}
               </div>
               {step.content.thumbnail_path && (
                 <img
                   src={step.content.thumbnail_path}
                   alt=""
                   className="h-10 w-14 rounded object-cover"
                 />
               )}
               <div className="flex-1 min-w-0">
                 <p className="font-medium truncate">{step.content.title}</p>
                 <p className="text-xs text-muted-foreground capitalize">{step.steppable_type}</p>
               </div>
               <Button
                 type="button"
                 variant="ghost"
                 size="icon"
                 className="h-8 w-8 text-muted-foreground hover:text-destructive"
                 onClick={() => removeStep(index)}
               >
                 <Trash2 className="h-4 w-4" />
               </Button>
             </div>
           ))}
         </div>
       )}
 
       <Dialog open={isPickerOpen} onOpenChange={setIsPickerOpen}>
         <DialogContent className="max-w-2xl">
           <DialogHeader>
             <DialogTitle>Add Step</DialogTitle>
           </DialogHeader>
           
           <div className="relative mb-4">
             <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
             <Input
               placeholder="Search content..."
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               className="pl-9"
             />
           </div>
 
           <Tabs defaultValue="videos">
             <TabsList className="grid w-full grid-cols-2">
               <TabsTrigger value="videos" className="gap-2">
                 <Video className="h-4 w-4" />
                 Videos ({filteredVideos.length})
               </TabsTrigger>
               <TabsTrigger value="pdfs" className="gap-2">
                 <FileText className="h-4 w-4" />
                 PDFs ({filteredPdfs.length})
               </TabsTrigger>
             </TabsList>
 
             <TabsContent value="videos" className="mt-4">
               <ScrollArea className="h-[300px]">
                 {filteredVideos.length === 0 ? (
                   <div className="text-center py-8 text-muted-foreground">
                     No videos found
                   </div>
                 ) : (
                   <div className="space-y-2 pr-4">
                     {filteredVideos.map((video) => (
                       <button
                         key={video.id}
                         type="button"
                         onClick={() => addStep('Video', video.id)}
                         disabled={isSelected('Video', video.id)}
                         className={`w-full flex items-center gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-muted/50 ${
                           isSelected('Video', video.id) ? 'opacity-50 cursor-not-allowed' : ''
                         }`}
                       >
                         {video.thumbnail_path ? (
                           <img
                             src={video.thumbnail_path}
                             alt=""
                             className="h-12 w-16 rounded object-cover"
                           />
                         ) : (
                           <div className="flex h-12 w-16 items-center justify-center rounded bg-muted">
                             <Video className="h-6 w-6 text-muted-foreground" />
                           </div>
                         )}
                         <div className="flex-1 min-w-0">
                           <p className="font-medium truncate">{video.title}</p>
                           <p className="text-sm text-muted-foreground truncate">
                             {video.description || "No description"}
                           </p>
                         </div>
                         {isSelected('Video', video.id) && (
                           <span className="text-xs text-muted-foreground">Added</span>
                         )}
                       </button>
                     ))}
                   </div>
                 )}
               </ScrollArea>
             </TabsContent>
 
             <TabsContent value="pdfs" className="mt-4">
               <ScrollArea className="h-[300px]">
                 {filteredPdfs.length === 0 ? (
                   <div className="text-center py-8 text-muted-foreground">
                     No PDFs found
                   </div>
                 ) : (
                   <div className="space-y-2 pr-4">
                     {filteredPdfs.map((pdf) => (
                       <button
                         key={pdf.id}
                         type="button"
                         onClick={() => addStep('Pdf', pdf.id)}
                         disabled={isSelected('Pdf', pdf.id)}
                         className={`w-full flex items-center gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-muted/50 ${
                           isSelected('Pdf', pdf.id) ? 'opacity-50 cursor-not-allowed' : ''
                         }`}
                       >
                         {pdf.thumbnail_path ? (
                           <img
                             src={pdf.thumbnail_path}
                             alt=""
                             className="h-12 w-16 rounded object-cover"
                           />
                         ) : (
                           <div className="flex h-12 w-16 items-center justify-center rounded bg-muted">
                             <FileText className="h-6 w-6 text-muted-foreground" />
                           </div>
                         )}
                         <div className="flex-1 min-w-0">
                           <p className="font-medium truncate">{pdf.title}</p>
                           <p className="text-sm text-muted-foreground truncate">
                             {pdf.description || "No description"}
                           </p>
                         </div>
                         {isSelected('Pdf', pdf.id) && (
                           <span className="text-xs text-muted-foreground">Added</span>
                         )}
                       </button>
                     ))}
                   </div>
                 )}
               </ScrollArea>
             </TabsContent>
           </Tabs>
         </DialogContent>
       </Dialog>
     </div>
   );
 }