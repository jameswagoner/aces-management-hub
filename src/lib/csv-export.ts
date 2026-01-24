import { Client } from "@/types/client";
import { formatPhoneNumber } from "./phone-utils";
import { format } from "date-fns";

export function exportClientsToCSV(clients: Client[]): void {
  const headers = [
    "Organization Name",
    "Status",
    "Primary Contact Name",
    "Primary Contact Email",
    "Primary Contact Phone",
    "Contract Start Date",
    "Notes",
    "Created At",
    "Updated At",
  ];

  const rows = clients.map((client) => [
    escapeCSV(client.organizationName),
    client.status,
    escapeCSV(client.primaryContactName || ""),
    escapeCSV(client.primaryContactEmail || ""),
    formatPhoneNumber(client.primaryContactPhone),
    client.contractStartDate
      ? format(new Date(client.contractStartDate), "yyyy-MM-dd")
      : "",
    escapeCSV(client.notes || ""),
    format(new Date(client.createdAt), "yyyy-MM-dd HH:mm:ss"),
    format(new Date(client.updatedAt), "yyyy-MM-dd HH:mm:ss"),
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.join(",")),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  
  link.setAttribute("href", url);
  link.setAttribute(
    "download",
    `clients_export_${format(new Date(), "yyyy-MM-dd")}.csv`
  );
  link.style.visibility = "hidden";
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function escapeCSV(value: string): string {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}
