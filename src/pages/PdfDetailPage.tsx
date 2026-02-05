import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Trash2, FileText, Globe, Users, Upload, Image } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { FileUploadZone } from "@/components/modules/FileUploadZone";
import { QuestionEditor, ClientAssignmentSelect } from "@/components/content";
import { DeletePdfDialog } from "@/components/pdfs";
import { usePdfs } from "@/hooks/usePdfs";
import { useClients } from "@/hooks/useClients";
import { useToast } from "@/hooks/use-toast";
import { Question } from "@/types/video";
 
 const PdfDetailPage = () => {
   const { id } = useParams<{ id: string }>();
   const navigate = useNavigate();
   const { toast } = useToast();
   const { pdfs, getPdf, updatePdf, deletePdf } = usePdfs();
   const { clients } = useClients();
 
   const pdf = getPdf(id || "");
 
   const [title, setTitle] = useState("");
   const [description, setDescription] = useState("");
   const [isGlobal, setIsGlobal] = useState(true);
   const [isPublished, setIsPublished] = useState(false);
   const [questions, setQuestions] = useState<Question[]>([]);
   const [clientIds, setClientIds] = useState<string[]>([]);
   const [pdfFile, setPdfFile] = useState<File | null>(null);
   const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
   const [showDelete, setShowDelete] = useState(false);
 
   useEffect(() => {
     if (pdf) {
       setTitle(pdf.title);
       setDescription(pdf.description || "");
       setIsGlobal(pdf.is_global);
       setIsPublished(pdf.is_published);
       setQuestions(pdf.questions || []);
       setClientIds(pdf.client_ids || []);
     }
   }, [pdf]);
 
   if (!pdf) {
     return (
       <div className="flex h-96 items-center justify-center">
         <p className="text-muted-foreground">PDF not found</p>
       </div>
     );
   }
 
   const handleSave = () => {
     updatePdf(pdf.id, {
       title,
       description,
       is_global: isGlobal,
       is_published: isPublished,
       questions,
       client_ids: clientIds,
     });
 
     toast({
       title: "PDF updated",
       description: `"${title}" has been saved.`,
     });
   };
 
   const handleDelete = () => {
     deletePdf(pdf.id);
     toast({
       title: "PDF deleted",
       description: `"${pdf.title}" has been deleted.`,
     });
     navigate("/pdfs");
   };
 
   return (
     <div className="space-y-6">
       {/* Top Navigation Bar */}
       <div className="flex items-center justify-between">
         <Button variant="ghost" size="sm" onClick={() => navigate("/pdfs")} className="gap-2">
           <ArrowLeft className="h-4 w-4" />
           Back to PDFs
         </Button>
         <div className="flex items-center gap-2">
           <Button variant="outline" size="sm" onClick={() => setShowDelete(true)}>
             <Trash2 className="mr-2 h-4 w-4" />
             Delete
           </Button>
           <Button size="sm" onClick={handleSave}>
             <Save className="mr-2 h-4 w-4" />
             Save Changes
           </Button>
         </div>
       </div>

       {/* Hero Section - PDF Preview & Thumbnail */}
       <Card className="overflow-hidden">
         <div className="grid md:grid-cols-2 gap-0">
           {/* PDF Preview */}
          <div className="bg-muted/30 p-4 border-r border-border">
            <div className="flex items-center gap-2 mb-3">
               <FileText className="h-5 w-5 text-primary" />
               <h3 className="font-semibold">PDF File</h3>
             </div>
             {pdf.pdf_path && !pdfFile ? (
              <div className="space-y-3">
                <div className="rounded-lg bg-muted h-24 flex items-center justify-center">
                  <FileText className="h-10 w-10 text-muted-foreground" />
                 </div>
                 <p className="text-sm text-muted-foreground truncate">{pdf.pdf_path}</p>
                 <FileUploadZone
                   accept=".pdf"
                   maxSize={50 * 1024 * 1024}
                   onFileSelect={setPdfFile}
                   onFileRemove={() => setPdfFile(null)}
                   selectedFile={pdfFile}
                   label="Replace PDF"
                   description="PDF files only (max 50MB)"
                   compact
                 />
               </div>
             ) : (
               <FileUploadZone
                 accept=".pdf"
                 maxSize={50 * 1024 * 1024}
                 onFileSelect={setPdfFile}
                 onFileRemove={() => setPdfFile(null)}
                 selectedFile={pdfFile}
                 label="Upload PDF"
                 description="PDF files only (max 50MB)"
                compact
               />
             )}
           </div>

           {/* Thumbnail */}
          <div className="p-4">
            <div className="flex items-center gap-2 mb-3">
               <Image className="h-5 w-5 text-primary" />
               <h3 className="font-semibold">Thumbnail</h3>
             </div>
             {pdf.thumbnail_path && !thumbnailFile ? (
              <div className="space-y-3">
                 <img
                   src={pdf.thumbnail_path}
                   alt="Thumbnail"
                  className="w-full max-w-[200px] rounded-lg object-cover aspect-video"
                 />
                 <FileUploadZone
                   accept=".jpg,.jpeg,.png,.webp"
                   maxSize={5 * 1024 * 1024}
                   onFileSelect={setThumbnailFile}
                   onFileRemove={() => setThumbnailFile(null)}
                   selectedFile={thumbnailFile}
                   label="Replace Thumbnail"
                   description="JPG, PNG, or WebP (max 5MB)"
                   compact
                 />
               </div>
             ) : (
              <div className="space-y-3">
                <div className="rounded-lg bg-muted h-24 w-full max-w-[200px] flex items-center justify-center">
                  <Image className="h-10 w-10 text-muted-foreground" />
                 </div>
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
               </div>
             )}
           </div>
         </div>
       </Card>

       {/* Title & Description Section */}
       <Card>
         <CardContent className="pt-6">
           <div className="grid md:grid-cols-2 gap-6">
             <div className="space-y-4">
               <div className="space-y-2">
                 <Label htmlFor="title">Title *</Label>
                 <Input
                   id="title"
                   value={title}
                   onChange={(e) => setTitle(e.target.value)}
                   placeholder="Enter PDF title..."
                   className="text-lg"
                 />
               </div>
               <div className="space-y-2">
                 <Label htmlFor="description">Description</Label>
                 <Textarea
                   id="description"
                   value={description}
                   onChange={(e) => setDescription(e.target.value)}
                   placeholder="Enter PDF description..."
                   rows={4}
                 />
               </div>
             </div>

             {/* Settings & Status */}
             <div className="space-y-6">
               <div className="rounded-lg border p-4 space-y-4">
                 <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Visibility Settings</h4>
                 
                 <div className="flex items-center justify-between">
                   <div className="space-y-0.5">
                     <Label className="flex items-center gap-2">
                       <Globe className="h-4 w-4" />
                       Global
                     </Label>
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

                 {/* Status Badges */}
                 <div className="flex items-center gap-2 pt-2 border-t">
                   {isGlobal ? (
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
                   {isPublished ? (
                     <Badge className="bg-success/10 text-success border-success/20">Published</Badge>
                   ) : (
                     <Badge variant="secondary">Draft</Badge>
                   )}
                 </div>
               </div>

               {/* Client Assignment */}
               {!isGlobal && (
                 <div className="rounded-lg border p-4 space-y-3">
                   <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Client Assignment</h4>
                   <ClientAssignmentSelect
                     clients={clients}
                     selectedIds={clientIds}
                     onChange={setClientIds}
                   />
                 </div>
               )}
             </div>
           </div>
         </CardContent>
       </Card>

       {/* Quiz Questions */}
       <Card>
         <CardHeader>
           <CardTitle>Quiz Questions</CardTitle>
         </CardHeader>
         <CardContent>
           <QuestionEditor questions={questions} onChange={setQuestions} />
         </CardContent>
       </Card>
 
       {/* Delete Dialog */}
       <DeletePdfDialog
         open={showDelete}
         onOpenChange={setShowDelete}
         pdf={pdf}
         onConfirm={handleDelete}
       />
     </div>
   );
 };
 
 export default PdfDetailPage;