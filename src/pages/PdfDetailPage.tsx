 import { useState, useEffect } from "react";
 import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Trash2, FileText, Globe, Users, Upload, X } from "lucide-react";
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
  const [isReplacingPdf, setIsReplacingPdf] = useState(false);
  const [isReplacingThumbnail, setIsReplacingThumbnail] = useState(false);
 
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
       {/* Header */}
       <div className="flex items-center justify-between">
         <div className="flex items-center gap-4">
           <Button variant="ghost" size="icon" onClick={() => navigate("/pdfs")}>
             <ArrowLeft className="h-5 w-5" />
           </Button>
           <div>
             <h1 className="text-2xl font-bold">{pdf.title}</h1>
             <div className="flex items-center gap-2 mt-1">
               {pdf.is_global ? (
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
               {pdf.is_published ? (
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
                   placeholder="Enter PDF title..."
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
             </CardContent>
           </Card>
 
            {/* PDF File & Thumbnail Row */}
            <div className="grid gap-6 md:grid-cols-2">
              {/* PDF File */}
              <Card>
                <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
                  <CardTitle className="text-base">PDF File</CardTitle>
                  {pdf.pdf_path && !isReplacingPdf && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsReplacingPdf(true)}
                      className="h-8 text-xs"
                    >
                      <Upload className="mr-1 h-3 w-3" />
                      Replace
                    </Button>
                  )}
                  {isReplacingPdf && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setIsReplacingPdf(false);
                        setPdfFile(null);
                      }}
                      className="h-8 text-xs"
                    >
                      <X className="mr-1 h-3 w-3" />
                      Cancel
                    </Button>
                  )}
                </CardHeader>
                <CardContent>
                  {pdf.pdf_path && !isReplacingPdf ? (
                    <div className="flex items-center gap-3 rounded-lg border bg-muted/50 p-3">
                      <FileText className="h-8 w-8 text-muted-foreground shrink-0" />
                      <p className="text-sm text-muted-foreground truncate">{pdf.pdf_path}</p>
                   </div>
                  ) : (
                   <FileUploadZone
                     accept=".pdf"
                     maxSize={50 * 1024 * 1024}
                      onFileSelect={(file) => {
                        setPdfFile(file);
                        setIsReplacingPdf(false);
                      }}
                      onFileRemove={() => {
                        setPdfFile(null);
                      }}
                     selectedFile={pdfFile}
                      label="Upload PDF"
                     description="PDF files only (max 50MB)"
                     compact
                   />
                  )}
                </CardContent>
              </Card>
 
              {/* Thumbnail */}
              <Card>
                <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
                  <CardTitle className="text-base">Thumbnail</CardTitle>
                  {pdf.thumbnail_path && !isReplacingThumbnail && (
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
                  {pdf.thumbnail_path && !isReplacingThumbnail ? (
                    <img
                      src={pdf.thumbnail_path}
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
            </div>
 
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