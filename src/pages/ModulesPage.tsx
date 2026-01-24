import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SearchInput } from "@/components/shared";
import {
  ModuleStats,
  ModulesTable,
  ModuleFormModal,
  DeleteModuleDialog,
  BulkActionsBar,
} from "@/components/modules";
import { useModules } from "@/hooks/useModules";
import { useDataTable } from "@/hooks/useDataTable";
import { TrainingModule, ContentType, TranscodingStatus } from "@/types/module";
import { useToast } from "@/hooks/use-toast";

const CONTENT_TYPE_OPTIONS = [
  { value: "all", label: "All Types" },
  { value: "video", label: "Video" },
  { value: "pdf", label: "PDF" },
];

const TRANSCODING_STATUS_OPTIONS = [
  { value: "all", label: "All Status" },
  { value: "none", label: "None" },
  { value: "pending", label: "Pending" },
  { value: "processing", label: "Processing" },
  { value: "completed", label: "Completed" },
  { value: "failed", label: "Failed" },
];

const ModulesPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const {
    modules,
    categories,
    stats,
    isLoading,
    createModule,
    updateModule,
    deleteModule,
    deleteModules,
    publishModules,
    retryTranscoding,
  } = useModules();

  const [activeTab, setActiveTab] = useState<"modules" | "categories">("modules");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingModule, setEditingModule] = useState<TrainingModule | null>(null);
  const [deletingModule, setDeletingModule] = useState<TrainingModule | null>(null);
  
  // Filters
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [contentTypeFilter, setContentTypeFilter] = useState<string>("all");
  const [transcodingFilter, setTranscodingFilter] = useState<string>("all");

  // Filter modules
  const filteredModules = modules.filter((module) => {
    if (categoryFilter !== "all" && module.categoryId !== categoryFilter) return false;
    if (contentTypeFilter !== "all" && module.contentType !== contentTypeFilter) return false;
    if (transcodingFilter !== "all" && module.transcodingStatus !== transcodingFilter) return false;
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
    selectedRows,
    toggleRowSelection,
    toggleAllSelection,
    isAllSelected,
    clearSelection,
  } = useDataTable<TrainingModule>({
    data: filteredModules,
    searchKeys: ["title", "description"],
    initialPageSize: 10,
  });

  const handleCreateModule = () => {
    setEditingModule(null);
    setIsFormOpen(true);
  };

  const handleEditModule = (module: TrainingModule) => {
    setEditingModule(module);
    setIsFormOpen(true);
  };

  const handleViewModule = (module: TrainingModule) => {
    navigate(`/modules/${module.id}`);
  };

  const handleDeleteModule = (module: TrainingModule) => {
    setDeletingModule(module);
  };

  const handleConfirmDelete = async () => {
    if (deletingModule) {
      await deleteModule(deletingModule.id);
      toast({
        title: "Module deleted",
        description: `"${deletingModule.title}" has been deleted.`,
      });
      setDeletingModule(null);
    }
  };

  const handleFormSubmit = async (
    data: { title: string; description: string; categoryId: string; contentType: ContentType; isPublished: boolean; file?: File; thumbnail?: File },
    publish: boolean
  ) => {
    if (editingModule) {
      await updateModule(editingModule.id, data);
      toast({
        title: publish ? "Module published" : "Module updated",
        description: `"${data.title}" has been ${publish ? "published" : "saved as draft"}.`,
      });
    } else {
      const newModule = await createModule({ ...data, isPublished: publish });
      toast({
        title: "Module created",
        description: data.contentType === "video" 
          ? "Video uploaded, transcoding started." 
          : `"${data.title}" has been created.`,
      });
    }
    setIsFormOpen(false);
    setEditingModule(null);
  };

  const handleRetryTranscoding = async (module: TrainingModule) => {
    await retryTranscoding(module.id);
    toast({
      title: "Transcoding restarted",
      description: `"${module.title}" has been queued for processing.`,
    });
  };

  // Bulk actions
  const handleBulkPublish = async () => {
    await publishModules(Array.from(selectedRows), true);
    toast({ title: "Modules published", description: `${selectedRows.size} modules have been published.` });
    clearSelection();
  };

  const handleBulkUnpublish = async () => {
    await publishModules(Array.from(selectedRows), false);
    toast({ title: "Modules unpublished", description: `${selectedRows.size} modules have been unpublished.` });
    clearSelection();
  };

  const handleBulkDelete = async () => {
    await deleteModules(Array.from(selectedRows));
    toast({ title: "Modules deleted", description: `${selectedRows.size} modules have been deleted.` });
    clearSelection();
  };

  const handleBulkRetryTranscoding = async () => {
    const failedIds = Array.from(selectedRows).filter(
      (id) => modules.find((m) => m.id === id)?.transcodingStatus === "failed"
    );
    for (const id of failedIds) {
      await retryTranscoding(id);
    }
    toast({ title: "Transcodings restarted", description: `${failedIds.length} modules have been queued for processing.` });
    clearSelection();
  };

  const hasFailedTranscodings = Array.from(selectedRows).some(
    (id) => modules.find((m) => m.id === id)?.transcodingStatus === "failed"
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Training Modules</h1>
          <p className="text-muted-foreground">Manage your training content</p>
        </div>
        <Button onClick={handleCreateModule}>
          <Plus className="mr-2 h-4 w-4" />
          Create Module
        </Button>
      </div>

      {/* Stats */}
      <ModuleStats stats={stats} />

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "modules" | "categories")}>
        <TabsList>
          <TabsTrigger value="modules">Modules</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
        </TabsList>

        <TabsContent value="modules" className="space-y-4">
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
                
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={contentTypeFilter} onValueChange={setContentTypeFilter}>
                  <SelectTrigger className="w-36">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {CONTENT_TYPE_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={transcodingFilter} onValueChange={setTranscodingFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Transcoding" />
                  </SelectTrigger>
                  <SelectContent>
                    {TRANSCODING_STATUS_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Bulk Actions */}
          <BulkActionsBar
            selectedCount={selectedRows.size}
            onPublish={handleBulkPublish}
            onUnpublish={handleBulkUnpublish}
            onDelete={handleBulkDelete}
            onRetryTranscoding={handleBulkRetryTranscoding}
            onClear={clearSelection}
            hasFailedTranscodings={hasFailedTranscodings}
          />

          {/* Table */}
          <Card>
            <CardContent className="p-0">
              <ModulesTable
                modules={paginatedData}
                categories={categories}
                selectedRows={selectedRows}
                onToggleRow={toggleRowSelection}
                onToggleAll={toggleAllSelection}
                isAllSelected={isAllSelected}
                sortColumn={sortColumn}
                sortDirection={sortDirection}
                onSort={toggleSort}
                onView={handleViewModule}
                onEdit={handleEditModule}
                onDelete={handleDeleteModule}
                onRetryTranscoding={handleRetryTranscoding}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories">
          <Card>
            <CardHeader>
              <CardTitle>Module Categories</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Category list will be rendered here in a separate component */}
              <p className="text-muted-foreground">
                Manage your training module categories. Drag to reorder, click edit to modify.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      <ModuleFormModal
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        module={editingModule}
        categories={categories}
        onSubmit={handleFormSubmit}
        isLoading={isLoading}
      />

      <DeleteModuleDialog
        open={!!deletingModule}
        onOpenChange={(open) => !open && setDeletingModule(null)}
        module={deletingModule}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default ModulesPage;
