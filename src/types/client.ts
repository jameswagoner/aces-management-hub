export interface Client {
  id: string;
  organizationName: string;
  status: ClientStatus;
  contractStartDate: string | null;
  notes: string | null;
  primaryContactName: string | null;
  primaryContactEmail: string | null;
  primaryContactPhone: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export type ClientStatus = "Active" | "Trial" | "Inactive";

export interface APIToken {
  id: string;
  clientId: string;
  token: string;
  name: string;
  abilities: string[];
  createdAt: string;
  lastUsedAt: string | null;
  revokedAt: string | null;
}

export interface ClientFormData {
  organizationName: string;
  status: ClientStatus;
  contractStartDate: string | null;
  notes: string;
  primaryContactName: string;
  primaryContactEmail: string;
  primaryContactPhone: string;
}
