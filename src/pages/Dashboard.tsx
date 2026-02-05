 import { Video, FileText, Layers, Building2 } from "lucide-react";
 import { Card, CardContent } from "@/components/ui/card";
 import { useVideos } from "@/hooks/useVideos";
 import { usePdfs } from "@/hooks/usePdfs";
 import { useNewModules } from "@/hooks/useNewModules";
 import { useClients } from "@/hooks/useClients";
 
const Dashboard = () => {
   const { videos } = useVideos();
   const { pdfs } = usePdfs();
   const { modules } = useNewModules();
   const { clients } = useClients();
 
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back to ACES Training Platform</p>
      </div>
 
       <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
         <Card>
           <CardContent className="pt-6">
             <div className="flex items-center gap-3">
               <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                 <Video className="h-5 w-5 text-primary" />
               </div>
               <div>
                 <p className="text-2xl font-bold">{videos.length}</p>
                 <p className="text-sm text-muted-foreground">Videos</p>
               </div>
             </div>
           </CardContent>
         </Card>
         <Card>
           <CardContent className="pt-6">
             <div className="flex items-center gap-3">
               <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                 <FileText className="h-5 w-5 text-destructive" />
               </div>
               <div>
                 <p className="text-2xl font-bold">{pdfs.length}</p>
                 <p className="text-sm text-muted-foreground">PDFs</p>
               </div>
             </div>
           </CardContent>
         </Card>
         <Card>
           <CardContent className="pt-6">
             <div className="flex items-center gap-3">
               <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
                 <Layers className="h-5 w-5 text-accent-foreground" />
               </div>
               <div>
                 <p className="text-2xl font-bold">{modules.length}</p>
                 <p className="text-sm text-muted-foreground">Modules</p>
               </div>
             </div>
           </CardContent>
         </Card>
         <Card>
           <CardContent className="pt-6">
             <div className="flex items-center gap-3">
               <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-info/10">
                 <Building2 className="h-5 w-5 text-info" />
               </div>
               <div>
                 <p className="text-2xl font-bold">{clients.length}</p>
                 <p className="text-sm text-muted-foreground">Clients</p>
               </div>
             </div>
           </CardContent>
         </Card>
       </div>
    </div>
  );
};

export default Dashboard;
