 import { Layers, ArrowUpDown, Eye, Pencil, Trash2, MoreHorizontal, Globe, X } from "lucide-react";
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
 import { Module } from "@/types/module.new";
 
 interface ModulesTableProps {
   modules: Module[];
   selectedRows: Set<string>;
   onToggleRow: (id: string) => void;
   onToggleAll: () => void;
   isAllSelected: boolean;
   sortColumn: string | null;
   sortDirection: "asc" | "desc";
   onSort: (column: string) => void;
   onView: (module: Module) => void;
   onEdit: (module: Module) => void;
   onDelete: (module: Module) => void;
 }
 
 export function NewModulesTable({
   modules,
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
 }: ModulesTableProps) {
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
           <TableHead>
             <SortableHeader column="title">Title</SortableHeader>
           </TableHead>
           <TableHead>Steps</TableHead>
           <TableHead>Global</TableHead>
           <TableHead>Published</TableHead>
           <TableHead className="w-16">Actions</TableHead>
         </TableRow>
       </TableHeader>
       <TableBody>
         {modules.length === 0 ? (
           <TableRow>
             <TableCell colSpan={6} className="h-32 text-center">
               <div className="flex flex-col items-center gap-2 text-muted-foreground">
                 <Layers className="h-8 w-8" />
                 <p>No modules found</p>
               </div>
             </TableCell>
           </TableRow>
         ) : (
           modules.map((module) => (
             <TableRow
               key={module.id}
               data-state={selectedRows.has(module.id) ? "selected" : undefined}
               onClick={() => onView(module)}
               className="cursor-pointer"
             >
               <TableCell onClick={(e) => e.stopPropagation()}>
                 <Checkbox
                   checked={selectedRows.has(module.id)}
                   onCheckedChange={() => onToggleRow(module.id)}
                   aria-label={`Select ${module.title}`}
                 />
               </TableCell>
               <TableCell>
                 <p className="font-medium">{module.title}</p>
               </TableCell>
               <TableCell>
                 <Badge variant="secondary">{module.steps.length} steps</Badge>
               </TableCell>
               <TableCell>
                 {module.is_global ? (
                   <Globe className="h-4 w-4 text-primary" />
                 ) : (
                   <X className="h-4 w-4 text-muted-foreground" />
                 )}
               </TableCell>
               <TableCell>
                 {module.is_published ? (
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
                     <DropdownMenuItem onClick={() => onView(module)}>
                       <Eye className="mr-2 h-4 w-4" />
                       View
                     </DropdownMenuItem>
                     <DropdownMenuItem onClick={() => onEdit(module)}>
                       <Pencil className="mr-2 h-4 w-4" />
                       Edit
                     </DropdownMenuItem>
                     <DropdownMenuItem
                       onClick={() => onDelete(module)}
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