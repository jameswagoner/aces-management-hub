import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Pencil, Trash2, RotateCcw } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ClientStatusBadge,
  ClientFormModal,
  DeleteClientDialog,
  APITokenSection,
} from "@/components/clients";
import { useClients } from "@/hooks/useClients";
import { Client, ClientFormData } from "@/types/client";
import { formatPhoneNumber } from "@/lib/phone-utils";

export default function ClientDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    clients,
    archivedClients,
    updateClient,
    deleteClient,
    restoreClient,
    generateAPIToken,
    revokeToken,
    getClientTokens,
  } = useClients();

  const [client, setClient] = useState<Client | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  useEffect(() => {
    const allClients = [...clients, ...archivedClients];
    const found = allClients.find((c) => c.id === id);
    setClient(found || null);
  }, [id, clients, archivedClients]);

  if (!client) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <p className="text-muted-foreground mb-4">Client not found</p>
        <Button variant="outline" onClick={() => navigate("/clients")}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Clients
        </Button>
      </div>
    );
  }

  const isArchived = !!client.deletedAt;
  const tokens = getClientTokens(client.id);

  const handleSave = (data: ClientFormData): Client | null => {
    return updateClient(client.id, data);
  };

  const handleDelete = () => {
    deleteClient(client.id);
    navigate("/clients");
  };

  const handleRestore = () => {
    restoreClient(client.id);
  };

  const DetailRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
    <div className="grid grid-cols-3 gap-4 py-3">
      <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
      <dd className="col-span-2 text-sm">{value || "—"}</dd>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/clients")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold">{client.organizationName}</h1>
              <ClientStatusBadge status={client.status} />
              {isArchived && (
                <span className="text-sm text-destructive font-medium">
                  (Archived)
                </span>
              )}
            </div>
            <p className="text-muted-foreground">Client Details</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isArchived ? (
            <Button onClick={handleRestore}>
              <RotateCcw className="mr-2 h-4 w-4" />
              Restore
            </Button>
          ) : (
            <>
              <Button variant="outline" onClick={() => setShowEditModal(true)}>
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </Button>
              <Button
                variant="destructive"
                onClick={() => setShowDeleteDialog(true)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Organization Details */}
        <Card>
          <CardHeader>
            <CardTitle>Organization Details</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="divide-y">
              <DetailRow label="Organization Name" value={client.organizationName} />
              <DetailRow
                label="Status"
                value={<ClientStatusBadge status={client.status} />}
              />
              <DetailRow
                label="Contract Start Date"
                value={
                  client.contractStartDate
                    ? format(new Date(client.contractStartDate), "PPP")
                    : null
                }
              />
              <DetailRow
                label="Notes"
                value={
                  client.notes ? (
                    <span className="whitespace-pre-wrap">{client.notes}</span>
                  ) : null
                }
              />
            </dl>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="divide-y">
              <DetailRow
                label="Primary Contact"
                value={client.primaryContactName}
              />
              <DetailRow
                label="Email"
                value={
                  client.primaryContactEmail ? (
                    <a
                      href={`mailto:${client.primaryContactEmail}`}
                      className="text-primary hover:underline"
                    >
                      {client.primaryContactEmail}
                    </a>
                  ) : null
                }
              />
              <DetailRow
                label="Phone"
                value={
                  client.primaryContactPhone ? (
                    <a
                      href={`tel:${client.primaryContactPhone}`}
                      className="text-primary hover:underline"
                    >
                      {formatPhoneNumber(client.primaryContactPhone)}
                    </a>
                  ) : null
                }
              />
            </dl>
          </CardContent>
        </Card>

        {/* Timestamps */}
        <Card>
          <CardHeader>
            <CardTitle>Timestamps</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="divide-y">
              <DetailRow
                label="Created"
                value={format(new Date(client.createdAt), "PPpp")}
              />
              <DetailRow
                label="Last Updated"
                value={format(new Date(client.updatedAt), "PPpp")}
              />
              {client.deletedAt && (
                <DetailRow
                  label="Deleted"
                  value={format(new Date(client.deletedAt), "PPpp")}
                />
              )}
            </dl>
          </CardContent>
        </Card>

        {/* API Tokens */}
        {!isArchived && (
          <Card>
            <CardHeader>
              <CardTitle>API Access</CardTitle>
            </CardHeader>
            <CardContent>
              <APITokenSection
                clientId={client.id}
                tokens={tokens}
                onGenerateToken={generateAPIToken}
                onRevokeToken={revokeToken}
              />
            </CardContent>
          </Card>
        )}
      </div>

      {/* Modals */}
      <ClientFormModal
        open={showEditModal}
        onOpenChange={setShowEditModal}
        client={client}
        onSave={handleSave}
      />

      <DeleteClientDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        client={client}
        onConfirm={handleDelete}
      />
    </div>
  );
}
