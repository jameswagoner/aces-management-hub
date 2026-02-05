 import { Video as VideoIcon, ArrowUpDown, Eye, Pencil, Trash2, MoreHorizontal, Globe, Check, X } from "lucide-react";
 import { Badge } from "@/components/ui/badge";
 import { Button } from "@/components/ui/button";
 import { Checkbox } from "@/components/ui/checkbox";
 import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
 } from "@/components/ui/table";
 import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuTrigger,
 } from "@/components/ui/dropdown-menu";
 import { Video, TranscodingStatus } from "@/types/video";
 
 interface VideosTableProps {
   videos: Video[];
   selectedRows: Set<string>;
   onToggleRow: (id: string) => void;
   onToggleAll: () => void;
   isAllSelected: boolean;
   sortColumn: string | null;
   sortDirection: "asc" | "desc";
   onSort: (column: string) => void;
   onView: (video: Video) => void;
   onEdit: (video: Video) => void;
   onDelete: (video: Video) => void;
   onRetryTranscoding: (video: Video) => void;
 }
 
 const statusConfig: Record<TranscodingStatus, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
   pending: { label: "Pending", variant: "outline" },
   processing: { label: "Processing", variant: "secondary" },
   completed: { label: "Completed", variant: "default" },
   failed: { label: "Failed", variant: "destructive" },
 };
 
 export function VideosTable({
   videos,
   selectedRows,
   onToggleRow,
   onToggleAll,
   isAllSelected,
   sortColumn,
   sortDirection,
   onSort,
   onView,
   onEdit,
   onDelete,
   onRetryTranscoding,
 }: VideosTableProps) {
   const SortableHeader = ({ column, children }: { column: string; children: React.ReactNode }) => (
     <Button
       variant="ghost"
       onClick={() => onSort(column)}
       className="h-auto p-0 font-medium hover:bg-transparent"
     >
       {children}
       <ArrowUpDown className="ml-2 h-4 w-4" />
     </Button>
   );
 
   return (
     <Table>
       <TableHeader>
         <TableRow>
           <TableHead className="w-12">
             <Checkbox
               checked={isAllSelected}
               onCheckedChange={onToggleAll}
               aria-label="Select all"
             />
           </TableHead>
           <TableHead className="w-16">Thumb</TableHead>
           <TableHead>
             <SortableHeader column="title">Title</SortableHeader>
           </TableHead>
           <TableHead>Transcoding</TableHead>
           <TableHead>Global</TableHead>
           <TableHead>Published</TableHead>
           <TableHead className="w-16">Actions</TableHead>
         </TableRow>
       </TableHeader>
       <TableBody>
         {videos.length === 0 ? (
           <TableRow>
             <TableCell colSpan={7} className="h-32 text-center">
               <div className="flex flex-col items-center gap-2 text-muted-foreground">
                 <VideoIcon className="h-8 w-8" />
                 <p>No videos found</p>
               </div>
             </TableCell>
           </TableRow>
         ) : (
           videos.map((video) => {
             const status = statusConfig[video.transcoding_status];
             return (
               <TableRow
                 key={video.id}
                 data-state={selectedRows.has(video.id) ? "selected" : undefined}
                 onClick={() => onView(video)}
                 className="cursor-pointer"
               >
                 <TableCell onClick={(e) => e.stopPropagation()}>
                   <Checkbox
                     checked={selectedRows.has(video.id)}
                     onCheckedChange={() => onToggleRow(video.id)}
                     aria-label={`Select ${video.title}`}
                   />
                 </TableCell>
                 <TableCell>
                   {video.thumbnail_path ? (
                     <img
                       src={video.thumbnail_path}
                       alt=""
                       className="h-10 w-14 rounded object-cover"
                     />
                   ) : (
                     <div className="flex h-10 w-14 items-center justify-center rounded bg-muted">
                       <VideoIcon className="h-5 w-5 text-muted-foreground" />
                     </div>
                   )}
                 </TableCell>
                 <TableCell>
                   <p className="font-medium">{video.title}</p>
                 </TableCell>
                 <TableCell>
                   <Badge variant={status.variant}>{status.label}</Badge>
                 </TableCell>
                 <TableCell>
                   {video.is_global ? (
                     <Globe className="h-4 w-4 text-primary" />
                   ) : (
                     <X className="h-4 w-4 text-muted-foreground" />
                   )}
                 </TableCell>
                 <TableCell>
                   {video.is_published ? (
                     <Badge className="bg-success/10 text-success border-success/20">
                       Published
                     </Badge>
                   ) : (
                     <Badge variant="secondary">Draft</Badge>
                   )}
                 </TableCell>
                 <TableCell onClick={(e) => e.stopPropagation()}>
                   <DropdownMenu>
                     <DropdownMenuTrigger asChild>
                       <Button variant="ghost" size="icon" className="h-8 w-8">
                         <MoreHorizontal className="h-4 w-4" />
                       </Button>
                     </DropdownMenuTrigger>
                     <DropdownMenuContent align="end">
                       <DropdownMenuItem onClick={() => onView(video)}>
                         <Eye className="mr-2 h-4 w-4" />
                         View
                       </DropdownMenuItem>
                       <DropdownMenuItem onClick={() => onEdit(video)}>
                         <Pencil className="mr-2 h-4 w-4" />
                         Edit
                       </DropdownMenuItem>
                       {video.transcoding_status === 'failed' && (
                         <DropdownMenuItem onClick={() => onRetryTranscoding(video)}>
                           Retry Transcoding
                         </DropdownMenuItem>
                       )}
                       <DropdownMenuItem
                         onClick={() => onDelete(video)}
                         className="text-destructive focus:text-destructive"
                       >
                         <Trash2 className="mr-2 h-4 w-4" />
                         Delete
                       </DropdownMenuItem>
                     </DropdownMenuContent>
                   </DropdownMenu>
                 </TableCell>
               </TableRow>
             );
           })
         )}
       </TableBody>
     </Table>
   );
 }