 import { useState } from "react";
 import { useNavigate } from "react-router-dom";
 import { Plus, FileText } from "lucide-react";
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
 import { PdfsTable, DeletePdfDialog } from "@/components/pdfs";
 import { usePdfs } from "@/hooks/usePdfs";
 import { useDataTable } from "@/hooks/useDataTable";
 import { Pdf } from "@/types/pdf";
 import { useToast } from "@/hooks/use-toast";
 
 const PdfsPage = () => {
   const navigate = useNavigate();
   const { toast } = useToast();
  const { pdfs, deletePdf, bulkUpdatePdfs, bulkDeletePdfs } = usePdfs();
 
   const [deletingPdf, setDeletingPdf] = useState<Pdf | null>(null);
   
   // Filters
   const [publishedFilter, setPublishedFilter] = useState<string>("all");
   const [globalFilter, setGlobalFilter] = useState<string>("all");
 
   // Filter PDFs
   const filteredPdfs = pdfs.filter((pdf) => {
     if (publishedFilter !== "all") {
       if (publishedFilter === "published" && !pdf.is_published) return false;
       if (publishedFilter === "draft" && pdf.is_published) return false;
     }
     if (globalFilter !== "all") {
       if (globalFilter === "global" && !pdf.is_global) return false;
       if (globalFilter === "client" && pdf.is_global) return false;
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
   } = useDataTable<Pdf>({
     data: filteredPdfs,
     searchKeys: ["title"],
     initialPageSize: 10,
   });
 
   const handleView = (pdf: Pdf) => {
     navigate(`/pdfs/${pdf.id}`);
   };
 
   const handleEdit = (pdf: Pdf) => {
     navigate(`/pdfs/${pdf.id}`);
   };
 
   const handleDelete = (pdf: Pdf) => {
     setDeletingPdf(pdf);
   };
 
   const handleConfirmDelete = () => {
     if (deletingPdf) {
       deletePdf(deletingPdf.id);
       toast({
         title: "PDF deleted",
         description: `"${deletingPdf.title}" has been deleted.`,
       });
       setDeletingPdf(null);
     }
   };
 
  const handleBulkMarkPublished = () => {
    const ids = Array.from(selectedRows);
    bulkUpdatePdfs(ids, { is_published: true });
    toast({
      title: "PDFs updated",
      description: `${ids.length} PDFs marked as published.`,
    });
    clearSelection();
  };

  const handleBulkMarkGlobal = () => {
    const ids = Array.from(selectedRows);
    bulkUpdatePdfs(ids, { is_global: true });
    toast({
      title: "PDFs updated",
      description: `${ids.length} PDFs marked as global.`,
    });
    clearSelection();
  };

  const handleBulkDelete = () => {
    const ids = Array.from(selectedRows);
    bulkDeletePdfs(ids);
    toast({
      title: "PDFs deleted",
      description: `${ids.length} PDFs have been deleted.`,
    });
    clearSelection();
  };

   return (
     <div className="space-y-6">
       {/* Header */}
       <div className="flex items-center justify-between">
         <div>
           <h1 className="text-2xl font-bold">PDFs</h1>
           <p className="text-muted-foreground">Manage your PDF documents</p>
         </div>
         <Button onClick={() => navigate("/pdfs/create")}>
           <Plus className="mr-2 h-4 w-4" />
           Create PDF
         </Button>
       </div>
 
       {/* Stats */}
       <div className="grid gap-4 sm:grid-cols-3">
         <Card>
           <CardContent className="pt-6">
             <div className="flex items-center gap-3">
               <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                 <FileText className="h-5 w-5 text-destructive" />
               </div>
               <div>
                 <p className="text-2xl font-bold">{pdfs.length}</p>
                 <p className="text-sm text-muted-foreground">Total PDFs</p>
               </div>
             </div>
           </CardContent>
         </Card>
         <Card>
           <CardContent className="pt-6">
             <p className="text-2xl font-bold">{pdfs.filter(p => p.is_published).length}</p>
             <p className="text-sm text-muted-foreground">Published</p>
           </CardContent>
         </Card>
         <Card>
           <CardContent className="pt-6">
             <p className="text-2xl font-bold">{pdfs.filter(p => p.is_global).length}</p>
             <p className="text-sm text-muted-foreground">Global</p>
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
               placeholder="Search PDFs..."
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
                itemLabel="PDFs"
              />
           </div>
         </CardContent>
       </Card>
 
       {/* Table */}
       <Card>
         <CardContent className="p-0">
           <PdfsTable
             pdfs={paginatedData}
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
       <DeletePdfDialog
         open={!!deletingPdf}
         onOpenChange={(open) => !open && setDeletingPdf(null)}
         pdf={deletingPdf}
         onConfirm={handleConfirmDelete}
       />
     </div>
   );
 };
 
 export default PdfsPage;