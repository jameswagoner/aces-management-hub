import { ArrowUpDown, Eye, Pencil, Trash2, RotateCcw } from "lucide-react";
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
import { Client } from "@/types/client";
import { ClientStatusBadge } from "./ClientStatusBadge";
import { formatPhoneNumber } from "@/lib/phone-utils";
import { format } from "date-fns";

interface ClientsTableProps {
  clients: Client[];
  selectedRows: Set<string>;
  onToggleRow: (id: string) => void;
  onToggleAll: () => void;
  isAllSelected: boolean;
  sortColumn: string | null;
  sortDirection: "asc" | "desc";
  onSort: (column: string) => void;
  onView: (client: Client) => void;
  onEdit: (client: Client) => void;
  onDelete: (client: Client) => void;
  onRestore?: (client: Client) => void;
  isArchived?: boolean;
}

export function ClientsTable({
  clients,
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
  onRestore,
  isArchived = false,
}: ClientsTableProps) {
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
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[50px]">
              <Checkbox
                checked={isAllSelected}
                onCheckedChange={onToggleAll}
                aria-label="Select all"
              />
            </TableHead>
            <TableHead>
              <SortableHeader column="organizationName">
                Organization Name
              </SortableHeader>
            </TableHead>
            <TableHead>
              <SortableHeader column="status">Status</SortableHeader>
            </TableHead>
            <TableHead>
              <SortableHeader column="primaryContactName">
                Contact Name
              </SortableHeader>
            </TableHead>
            <TableHead>
              <SortableHeader column="primaryContactEmail">
                Email
              </SortableHeader>
            </TableHead>
            <TableHead>
              <SortableHeader column="primaryContactPhone">
                Phone
              </SortableHeader>
            </TableHead>
            <TableHead>
              <SortableHeader column="contractStartDate">
                Contract Start
              </SortableHeader>
            </TableHead>
            <TableHead className="w-[120px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {clients.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="h-24 text-center">
                No clients found
              </TableCell>
            </TableRow>
          ) : (
            clients.map((client) => (
              <TableRow key={client.id}>
                <TableCell>
                  <Checkbox
                    checked={selectedRows.has(client.id)}
                    onCheckedChange={() => onToggleRow(client.id)}
                    aria-label={`Select ${client.organizationName}`}
                  />
                </TableCell>
                <TableCell className="font-medium">
                  {client.organizationName}
                </TableCell>
                <TableCell>
                  <ClientStatusBadge status={client.status} />
                </TableCell>
                <TableCell>{client.primaryContactName || "—"}</TableCell>
                <TableCell>{client.primaryContactEmail || "—"}</TableCell>
                <TableCell>
                  {formatPhoneNumber(client.primaryContactPhone) || "—"}
                </TableCell>
                <TableCell>
                  {client.contractStartDate
                    ? format(new Date(client.contractStartDate), "PP")
                    : "—"}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => onView(client)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    {!isArchived && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => onEdit(client)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                    )}
                    {isArchived && onRestore ? (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => onRestore(client)}
                      >
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                    ) : (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => onDelete(client)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
