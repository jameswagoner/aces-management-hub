 import { useState } from "react";
 import { useNavigate } from "react-router-dom";
 import { Plus, Video } from "lucide-react";
 import { Button } from "@/components/ui/button";
 import { Card, CardContent } from "@/components/ui/card";
 import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
 } from "@/components/ui/select";
import { SearchInput, DataTablePagination, BulkActionsDropdown } from "@/components/shared";
 import { VideosTable, DeleteVideoDialog } from "@/components/videos";
 import { useVideos } from "@/hooks/useVideos";
 import { useDataTable } from "@/hooks/useDataTable";
 import { Video as VideoType } from "@/types/video";
 import { useToast } from "@/hooks/use-toast";
 
 const VideosPage = () => {
   const navigate = useNavigate();
   const { toast } = useToast();
  const { videos, deleteVideo, retryTranscoding, bulkUpdateVideos, bulkDeleteVideos } = useVideos();
 
   const [deletingVideo, setDeletingVideo] = useState<VideoType | null>(null);
   
   // Filters
   const [publishedFilter, setPublishedFilter] = useState<string>("all");
   const [globalFilter, setGlobalFilter] = useState<string>("all");
   const [transcodingFilter, setTranscodingFilter] = useState<string>("all");
 
   // Filter videos
   const filteredVideos = videos.filter((video) => {
     if (publishedFilter !== "all") {
       if (publishedFilter === "published" && !video.is_published) return false;
       if (publishedFilter === "draft" && video.is_published) return false;
     }
     if (globalFilter !== "all") {
       if (globalFilter === "global" && !video.is_global) return false;
       if (globalFilter === "client" && video.is_global) return false;
     }
     if (transcodingFilter !== "all" && video.transcoding_status !== transcodingFilter) return false;
     return true;
   });
 
   const {
     paginatedData,
     searchQuery,
     setSearchQuery,
     sortColumn,
     sortDirection,
     toggleSort,
     currentPage,
     setCurrentPage,
     pageSize,
     setPageSize,
     totalPages,
     totalItems,
     selectedRows,
     toggleRowSelection,
     toggleAllSelection,
     isAllSelected,
    clearSelection,
   } = useDataTable<VideoType>({
     data: filteredVideos,
     searchKeys: ["title"],
     initialPageSize: 10,
   });
 
   const handleView = (video: VideoType) => {
     navigate(`/videos/${video.id}`);
   };
 
   const handleEdit = (video: VideoType) => {
     navigate(`/videos/${video.id}`);
   };
 
   const handleDelete = (video: VideoType) => {
     setDeletingVideo(video);
   };
 
   const handleConfirmDelete = () => {
     if (deletingVideo) {
       deleteVideo(deletingVideo.id);
       toast({
         title: "Video deleted",
         description: `"${deletingVideo.title}" has been deleted.`,
       });
       setDeletingVideo(null);
     }
   };
 
   const handleRetryTranscoding = (video: VideoType) => {
     retryTranscoding(video.id);
     toast({
       title: "Transcoding restarted",
       description: `"${video.title}" has been queued for processing.`,
     });
   };
 
  const handleBulkMarkPublished = () => {
    const ids = Array.from(selectedRows);
    bulkUpdateVideos(ids, { is_published: true });
    toast({
      title: "Videos updated",
      description: `${ids.length} videos marked as published.`,
    });
    clearSelection();
  };

  const handleBulkMarkGlobal = () => {
    const ids = Array.from(selectedRows);
    bulkUpdateVideos(ids, { is_global: true });
    toast({
      title: "Videos updated",
      description: `${ids.length} videos marked as global.`,
    });
    clearSelection();
  };

  const handleBulkDelete = () => {
    const ids = Array.from(selectedRows);
    bulkDeleteVideos(ids);
    toast({
      title: "Videos deleted",
      description: `${ids.length} videos have been deleted.`,
    });
    clearSelection();
  };

   return (
     <div className="space-y-6">
       {/* Header */}
       <div className="flex items-center justify-between">
         <div>
           <h1 className="text-2xl font-bold">Videos</h1>
           <p className="text-muted-foreground">Manage your video content</p>
         </div>
         <Button onClick={() => navigate("/videos/create")}>
           <Plus className="mr-2 h-4 w-4" />
           Create Video
         </Button>
       </div>
 
       {/* Stats */}
       <div className="grid gap-4 sm:grid-cols-4">
         <Card>
           <CardContent className="pt-6">
             <div className="flex items-center gap-3">
               <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                 <Video className="h-5 w-5 text-primary" />
               </div>
               <div>
                 <p className="text-2xl font-bold">{videos.length}</p>
                 <p className="text-sm text-muted-foreground">Total Videos</p>
               </div>
             </div>
           </CardContent>
         </Card>
         <Card>
           <CardContent className="pt-6">
             <p className="text-2xl font-bold">{videos.filter(v => v.is_published).length}</p>
             <p className="text-sm text-muted-foreground">Published</p>
           </CardContent>
         </Card>
         <Card>
           <CardContent className="pt-6">
             <p className="text-2xl font-bold">{videos.filter(v => v.transcoding_status === 'processing').length}</p>
             <p className="text-sm text-muted-foreground">Processing</p>
           </CardContent>
         </Card>
         <Card>
           <CardContent className="pt-6">
             <p className="text-2xl font-bold">{videos.filter(v => v.transcoding_status === 'failed').length}</p>
             <p className="text-sm text-muted-foreground">Failed</p>
           </CardContent>
         </Card>
       </div>
 
       {/* Filters */}
       <Card>
         <CardContent className="p-4">
           <div className="flex flex-wrap items-center gap-4">
             <SearchInput
               value={searchQuery}
               onChange={setSearchQuery}
               placeholder="Search videos..."
               className="w-64"
             />
             
             <Select value={publishedFilter} onValueChange={setPublishedFilter}>
               <SelectTrigger className="w-36">
                 <SelectValue placeholder="Status" />
               </SelectTrigger>
               <SelectContent>
                 <SelectItem value="all">All Status</SelectItem>
                 <SelectItem value="published">Published</SelectItem>
                 <SelectItem value="draft">Draft</SelectItem>
               </SelectContent>
             </Select>
 
             <Select value={globalFilter} onValueChange={setGlobalFilter}>
               <SelectTrigger className="w-36">
                 <SelectValue placeholder="Scope" />
               </SelectTrigger>
               <SelectContent>
                 <SelectItem value="all">All Scope</SelectItem>
                 <SelectItem value="global">Global</SelectItem>
                 <SelectItem value="client">Client-specific</SelectItem>
               </SelectContent>
             </Select>
 
             <Select value={transcodingFilter} onValueChange={setTranscodingFilter}>
               <SelectTrigger className="w-40">
                 <SelectValue placeholder="Transcoding" />
               </SelectTrigger>
               <SelectContent>
                 <SelectItem value="all">All Transcoding</SelectItem>
                 <SelectItem value="pending">Pending</SelectItem>
                 <SelectItem value="processing">Processing</SelectItem>
                 <SelectItem value="completed">Completed</SelectItem>
                 <SelectItem value="failed">Failed</SelectItem>
               </SelectContent>
             </Select>

              <BulkActionsDropdown
                selectedCount={selectedRows.size}
                onMarkPublished={handleBulkMarkPublished}
                onMarkGlobal={handleBulkMarkGlobal}
                onDelete={handleBulkDelete}
                itemLabel="videos"
              />
           </div>
         </CardContent>
       </Card>
 
       {/* Table */}
       <Card>
         <CardContent className="p-0">
           <VideosTable
             videos={paginatedData}
             selectedRows={selectedRows}
             onToggleRow={toggleRowSelection}
             onToggleAll={toggleAllSelection}
             isAllSelected={isAllSelected}
             sortColumn={sortColumn}
             sortDirection={sortDirection}
             onSort={toggleSort}
             onView={handleView}
             onEdit={handleEdit}
             onDelete={handleDelete}
             onRetryTranscoding={handleRetryTranscoding}
           />
           <DataTablePagination
             currentPage={currentPage}
             totalPages={totalPages}
             pageSize={pageSize}
             totalItems={totalItems}
             onPageChange={setCurrentPage}
             onPageSizeChange={setPageSize}
           />
         </CardContent>
       </Card>
 
       {/* Delete Dialog */}
       <DeleteVideoDialog
         open={!!deletingVideo}
         onOpenChange={(open) => !open && setDeletingVideo(null)}
         video={deletingVideo}
         onConfirm={handleConfirmDelete}
       />
     </div>
   );
 };
 
 export default VideosPage;