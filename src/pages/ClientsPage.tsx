import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Download, Trash2, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SearchInput } from "@/components/shared/SearchInput";
import { FilterSelect } from "@/components/shared/FilterSelect";
import { DataTablePagination } from "@/components/shared/DataTablePagination";
import {
  ClientsTable,
  ClientFormModal,
  DeleteClientDialog,
} from "@/components/clients";
import { useClients } from "@/hooks/useClients";
import { useDataTable } from "@/hooks/useDataTable";
import { Client, ClientFormData, ClientStatus } from "@/types/client";
import { exportClientsToCSV } from "@/lib/csv-export";

const STATUS_OPTIONS = [
  { value: "Active", label: "Active" },
  { value: "Trial", label: "Trial" },
  { value: "Inactive", label: "Inactive" },
];

export default function ClientsPage() {
  const navigate = useNavigate();
  const {
    clients,
    archivedClients,
    activeCount,
    createClient,
    updateClient,
    deleteClient,
    restoreClient,
    permanentDeleteClient,
    bulkDelete,
    bulkUpdateStatus,
  } = useClients();

  const [activeTab, setActiveTab] = useState("active");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [deletingClient, setDeletingClient] = useState<Client | null>(null);
  const [permanentDelete, setPermanentDelete] = useState(false);

  // Filter by status
  const filteredByStatus = useMemo(() => {
    if (statusFilter === "all") return clients;
    return clients.filter((c) => c.status === statusFilter);
  }, [clients, statusFilter]);

  const filteredArchivedByStatus = useMemo(() => {
    if (statusFilter === "all") return archivedClients;
    return archivedClients.filter((c) => c.status === statusFilter);
  }, [archivedClients, statusFilter]);

  // Data table for active clients
  const activeTable = useDataTable<Client>({
    data: filteredByStatus,
    searchKeys: ["organizationName", "primaryContactEmail"],
    initialPageSize: 25,
  });

  // Data table for archived clients
  const archivedTable = useDataTable<Client>({
    data: filteredArchivedByStatus,
    searchKeys: ["organizationName", "primaryContactEmail"],
    initialPageSize: 25,
  });

  const currentTable = activeTab === "active" ? activeTable : archivedTable;

  const handleCreateClient = () => {
    setEditingClient(null);
    setShowFormModal(true);
  };

  const handleEditClient = (client: Client) => {
    setEditingClient(client);
    setShowFormModal(true);
  };

  const handleViewClient = (client: Client) => {
    navigate(`/clients/${client.id}`);
  };

  const handleDeleteClient = (client: Client) => {
    setDeletingClient(client);
    setPermanentDelete(activeTab === "archived");
  };

  const handleConfirmDelete = () => {
    if (deletingClient) {
      if (permanentDelete) {
        permanentDeleteClient(deletingClient.id);
      } else {
        deleteClient(deletingClient.id);
      }
      setDeletingClient(null);
      currentTable.clearSelection();
    }
  };

  const handleRestoreClient = (client: Client) => {
    restoreClient(client.id);
  };

  const handleSaveClient = (data: ClientFormData): Client | null => {
    if (editingClient) {
      return updateClient(editingClient.id, data);
    }
    return createClient(data);
  };

  const handleSaveAndAddAnother = (data: ClientFormData): Client | null => {
    return createClient(data);
  };

  const handleBulkDelete = () => {
    const ids = Array.from(currentTable.selectedRows);
    if (ids.length > 0) {
      bulkDelete(ids);
      currentTable.clearSelection();
    }
  };

  const handleBulkStatusChange = (status: ClientStatus) => {
    const ids = Array.from(activeTable.selectedRows);
    if (ids.length > 0) {
      bulkUpdateStatus(ids, status);
      activeTable.clearSelection();
    }
  };

  const handleExportCSV = () => {
    exportClientsToCSV(activeTab === "active" ? clients : archivedClients);
  };

  const hasSelection = currentTable.selectedRows.size > 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Clients</h1>
          <p className="text-muted-foreground">
            Manage your client organizations
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-sm">
            {activeCount} Active
          </Badge>
          <Button variant="outline" onClick={handleExportCSV}>
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
          <Button onClick={handleCreateClient}>
            <Plus className="mr-2 h-4 w-4" />
            Add Client
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="active">
            Active ({clients.length})
          </TabsTrigger>
          <TabsTrigger value="archived">
            Archived ({archivedClients.length})
          </TabsTrigger>
        </TabsList>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 items-center gap-2">
            <SearchInput
              value={currentTable.searchQuery}
              onChange={currentTable.setSearchQuery}
              placeholder="Search by name or email..."
              className="w-full max-w-sm"
            />
            <FilterSelect
              value={statusFilter}
              onChange={setStatusFilter}
              options={STATUS_OPTIONS}
              placeholder="Filter by status"
              className="w-[160px]"
            />
          </div>

          {hasSelection && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {currentTable.selectedRows.size} selected
              </span>
              {activeTab === "active" && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm">
                      Change Status
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => handleBulkStatusChange("Active")}>
                      Set to Active
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleBulkStatusChange("Trial")}>
                      Set to Trial
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleBulkStatusChange("Inactive")}>
                      Set to Inactive
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
              <Button
                variant="destructive"
                size="sm"
                onClick={handleBulkDelete}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete Selected
              </Button>
            </div>
          )}
        </div>

        <TabsContent value="active" className="mt-4">
          {clients.length === 0 && !activeTable.searchQuery ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Building2 className="h-16 w-16 text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-semibold mb-2">No clients yet</h3>
              <p className="text-muted-foreground mb-4">
                Get started by creating your first client
              </p>
              <Button onClick={handleCreateClient}>
                <Plus className="mr-2 h-4 w-4" />
                Create First Client
              </Button>
            </div>
          ) : (
            <>
              <ClientsTable
                clients={activeTable.paginatedData}
                selectedRows={activeTable.selectedRows}
                onToggleRow={activeTable.toggleRowSelection}
                onToggleAll={activeTable.toggleAllSelection}
                isAllSelected={activeTable.isAllSelected}
                sortColumn={activeTable.sortColumn}
                sortDirection={activeTable.sortDirection}
                onSort={activeTable.toggleSort}
                onView={handleViewClient}
                onEdit={handleEditClient}
                onDelete={handleDeleteClient}
              />
              <DataTablePagination
                currentPage={activeTable.currentPage}
                totalPages={activeTable.totalPages}
                pageSize={activeTable.pageSize}
                totalItems={activeTable.filteredData.length}
                onPageChange={activeTable.setCurrentPage}
                onPageSizeChange={activeTable.setPageSize}
              />
            </>
          )}
        </TabsContent>

        <TabsContent value="archived" className="mt-4">
          {archivedClients.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Trash2 className="h-16 w-16 text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-semibold mb-2">No archived clients</h3>
              <p className="text-muted-foreground">
                Deleted clients will appear here
              </p>
            </div>
          ) : (
            <>
              <ClientsTable
                clients={archivedTable.paginatedData}
                selectedRows={archivedTable.selectedRows}
                onToggleRow={archivedTable.toggleRowSelection}
                onToggleAll={archivedTable.toggleAllSelection}
                isAllSelected={archivedTable.isAllSelected}
                sortColumn={archivedTable.sortColumn}
                sortDirection={archivedTable.sortDirection}
                onSort={archivedTable.toggleSort}
                onView={handleViewClient}
                onEdit={handleEditClient}
                onDelete={handleDeleteClient}
                onRestore={handleRestoreClient}
                isArchived
              />
              <DataTablePagination
                currentPage={archivedTable.currentPage}
                totalPages={archivedTable.totalPages}
                pageSize={archivedTable.pageSize}
                totalItems={archivedTable.filteredData.length}
                onPageChange={archivedTable.setCurrentPage}
                onPageSizeChange={archivedTable.setPageSize}
              />
            </>
          )}
        </TabsContent>
      </Tabs>

      {/* Modals */}
      <ClientFormModal
        open={showFormModal}
        onOpenChange={setShowFormModal}
        client={editingClient}
        onSave={handleSaveClient}
        onSaveAndAddAnother={editingClient ? undefined : handleSaveAndAddAnother}
      />

      <DeleteClientDialog
        open={!!deletingClient}
        onOpenChange={(open) => !open && setDeletingClient(null)}
        client={deletingClient}
        onConfirm={handleConfirmDelete}
        permanent={permanentDelete}
      />
    </div>
  );
}
