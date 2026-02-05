 import { useState } from "react";
 import { useNavigate } from "react-router-dom";
 import { Plus, Layers } from "lucide-react";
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
 import { NewModulesTable, DeleteNewModuleDialog } from "@/components/newmodules";
 import { useNewModules } from "@/hooks/useNewModules";
 import { useDataTable } from "@/hooks/useDataTable";
 import { Module } from "@/types/module.new";
 import { useToast } from "@/hooks/use-toast";
 
 const NewModulesPage = () => {
   const navigate = useNavigate();
   const { toast } = useToast();
  const { modules, deleteModule, bulkUpdateModules, bulkDeleteModules } = useNewModules();
 
   const [deletingModule, setDeletingModule] = useState<Module | null>(null);
   
   // Filters
   const [publishedFilter, setPublishedFilter] = useState<string>("all");
   const [globalFilter, setGlobalFilter] = useState<string>("all");
 
   // Filter modules
   const filteredModules = modules.filter((module) => {
     if (publishedFilter !== "all") {
       if (publishedFilter === "published" && !module.is_published) return false;
       if (publishedFilter === "draft" && module.is_published) return false;
     }
     if (globalFilter !== "all") {
       if (globalFilter === "global" && !module.is_global) return false;
       if (globalFilter === "client" && module.is_global) return false;
     }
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
   } = useDataTable<Module>({
     data: filteredModules,
     searchKeys: ["title"],
     initialPageSize: 10,
   });
 
   const handleView = (module: Module) => {
     navigate(`/modules/${module.id}`);
   };
 
   const handleEdit = (module: Module) => {
     navigate(`/modules/${module.id}`);
   };
 
   const handleDelete = (module: Module) => {
     setDeletingModule(module);
   };
 
   const handleConfirmDelete = () => {
     if (deletingModule) {
       deleteModule(deletingModule.id);
       toast({
         title: "Module deleted",
         description: `"${deletingModule.title}" has been deleted.`,
       });
       setDeletingModule(null);
     }
   };
 
  const handleBulkMarkPublished = () => {
    const ids = Array.from(selectedRows);
    bulkUpdateModules(ids, { is_published: true });
    toast({
      title: "Modules updated",
      description: `${ids.length} modules marked as published.`,
    });
    clearSelection();
  };

  const handleBulkMarkGlobal = () => {
    const ids = Array.from(selectedRows);
    bulkUpdateModules(ids, { is_global: true });
    toast({
      title: "Modules updated",
      description: `${ids.length} modules marked as global.`,
    });
    clearSelection();
  };

  const handleBulkDelete = () => {
    const ids = Array.from(selectedRows);
    bulkDeleteModules(ids);
    toast({
      title: "Modules deleted",
      description: `${ids.length} modules have been deleted.`,
    });
    clearSelection();
  };

   return (
     <div className="space-y-6">
       {/* Header */}
       <div className="flex items-center justify-between">
         <div>
           <h1 className="text-2xl font-bold">Modules</h1>
           <p className="text-muted-foreground">Combine videos and PDFs into learning paths</p>
         </div>
         <Button onClick={() => navigate("/modules/create")}>
           <Plus className="mr-2 h-4 w-4" />
           Create Module
         </Button>
       </div>
 
       {/* Stats */}
       <div className="grid gap-4 sm:grid-cols-3">
         <Card>
           <CardContent className="pt-6">
             <div className="flex items-center gap-3">
               <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
                 <Layers className="h-5 w-5 text-accent-foreground" />
               </div>
               <div>
                 <p className="text-2xl font-bold">{modules.length}</p>
                 <p className="text-sm text-muted-foreground">Total Modules</p>
               </div>
             </div>
           </CardContent>
         </Card>
         <Card>
           <CardContent className="pt-6">
             <p className="text-2xl font-bold">{modules.filter(m => m.is_published).length}</p>
             <p className="text-sm text-muted-foreground">Published</p>
           </CardContent>
         </Card>
         <Card>
           <CardContent className="pt-6">
             <p className="text-2xl font-bold">{modules.reduce((acc, m) => acc + m.steps.length, 0)}</p>
             <p className="text-sm text-muted-foreground">Total Steps</p>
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
               placeholder="Search modules..."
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

              <BulkActionsDropdown
                selectedCount={selectedRows.size}
                onMarkPublished={handleBulkMarkPublished}
                onMarkGlobal={handleBulkMarkGlobal}
                onDelete={handleBulkDelete}
                itemLabel="modules"
              />
           </div>
         </CardContent>
       </Card>
 
       {/* Table */}
       <Card>
         <CardContent className="p-0">
           <NewModulesTable
             modules={paginatedData}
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
       <DeleteNewModuleDialog
         open={!!deletingModule}
         onOpenChange={(open) => !open && setDeletingModule(null)}
         module={deletingModule}
         onConfirm={handleConfirmDelete}
       />
     </div>
   );
 };
 
 export default NewModulesPage;