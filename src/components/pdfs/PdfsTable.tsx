 import { FileText, ArrowUpDown, Eye, Pencil, Trash2, MoreHorizontal, Globe, X } from "lucide-react";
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
 import { Pdf } from "@/types/pdf";
 
 interface PdfsTableProps {
   pdfs: Pdf[];
   selectedRows: Set<string>;
   onToggleRow: (id: string) => void;
   onToggleAll: () => void;
   isAllSelected: boolean;
   sortColumn: string | null;
   sortDirection: "asc" | "desc";
   onSort: (column: string) => void;
   onView: (pdf: Pdf) => void;
   onEdit: (pdf: Pdf) => void;
   onDelete: (pdf: Pdf) => void;
 }
 
 export function PdfsTable({
   pdfs,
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
 }: PdfsTableProps) {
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
           <TableHead>Global</TableHead>
           <TableHead>Published</TableHead>
           <TableHead className="w-16">Actions</TableHead>
         </TableRow>
       </TableHeader>
       <TableBody>
         {pdfs.length === 0 ? (
           <TableRow>
             <TableCell colSpan={6} className="h-32 text-center">
               <div className="flex flex-col items-center gap-2 text-muted-foreground">
                 <FileText className="h-8 w-8" />
                 <p>No PDFs found</p>
               </div>
             </TableCell>
           </TableRow>
         ) : (
           pdfs.map((pdf) => (
             <TableRow
               key={pdf.id}
               data-state={selectedRows.has(pdf.id) ? "selected" : undefined}
               onClick={() => onView(pdf)}
               className="cursor-pointer"
             >
               <TableCell onClick={(e) => e.stopPropagation()}>
                 <Checkbox
                   checked={selectedRows.has(pdf.id)}
                   onCheckedChange={() => onToggleRow(pdf.id)}
                   aria-label={`Select ${pdf.title}`}
                 />
               </TableCell>
               <TableCell>
                 {pdf.thumbnail_path ? (
                   <img
                     src={pdf.thumbnail_path}
                     alt=""
                     className="h-10 w-14 rounded object-cover"
                   />
                 ) : (
                   <div className="flex h-10 w-14 items-center justify-center rounded bg-muted">
                     <FileText className="h-5 w-5 text-muted-foreground" />
                   </div>
                 )}
               </TableCell>
               <TableCell>
                 <p className="font-medium">{pdf.title}</p>
               </TableCell>
               <TableCell>
                 {pdf.is_global ? (
                   <Globe className="h-4 w-4 text-primary" />
                 ) : (
                   <X className="h-4 w-4 text-muted-foreground" />
                 )}
               </TableCell>
               <TableCell>
                 {pdf.is_published ? (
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
                     <DropdownMenuItem onClick={() => onView(pdf)}>
                       <Eye className="mr-2 h-4 w-4" />
                       View
                     </DropdownMenuItem>
                     <DropdownMenuItem onClick={() => onEdit(pdf)}>
                       <Pencil className="mr-2 h-4 w-4" />
                       Edit
                     </DropdownMenuItem>
                     <DropdownMenuItem
                       onClick={() => onDelete(pdf)}
                       className="text-destructive focus:text-destructive"
                     >
                       <Trash2 className="mr-2 h-4 w-4" />
                       Delete
                     </DropdownMenuItem>
                   </DropdownMenuContent>
                 </DropdownMenu>
               </TableCell>
             </TableRow>
           ))
         )}
       </TableBody>
     </Table>
   );
 }