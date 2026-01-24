import { useState, useCallback, useEffect } from "react";
import { Client, ClientFormData, APIToken, ClientStatus } from "@/types/client";
import { toast } from "@/hooks/use-toast";

const STORAGE_KEY = "clients";
const TOKENS_STORAGE_KEY = "client_api_tokens";

function generateId(): string {
  return crypto.randomUUID();
}

function generateToken(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let token = "clnt_";
  for (let i = 0; i < 32; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return token;
}

function loadClients(): Client[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveClients(clients: Client[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
}

function loadTokens(): APIToken[] {
  try {
    const stored = localStorage.getItem(TOKENS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveTokens(tokens: APIToken[]): void {
  localStorage.setItem(TOKENS_STORAGE_KEY, JSON.stringify(tokens));
}

function seedExampleClients(): void {
  const existing = loadClients();
  if (existing.length > 0) return;

  const now = new Date().toISOString();
  const exampleClients: Client[] = [
    {
      id: crypto.randomUUID(),
      organizationName: "Acme Corporation",
      status: "Active",
      contractStartDate: "2024-01-15",
      notes: "Enterprise client with multi-year contract. Primary focus on compliance training.",
      primaryContactName: "John Smith",
      primaryContactEmail: "john.smith@acme.com",
      primaryContactPhone: "5551234567",
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
    },
    {
      id: crypto.randomUUID(),
      organizationName: "TechStart Inc",
      status: "Trial",
      contractStartDate: "2024-06-01",
      notes: "30-day trial period. Evaluating for 50 users.",
      primaryContactName: "Sarah Johnson",
      primaryContactEmail: "sarah@techstart.io",
      primaryContactPhone: "5559876543",
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
    },
    {
      id: crypto.randomUUID(),
      organizationName: "Global Industries Ltd",
      status: "Active",
      contractStartDate: "2023-09-01",
      notes: null,
      primaryContactName: "Michael Chen",
      primaryContactEmail: "m.chen@globalind.com",
      primaryContactPhone: "5555551212",
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
    },
  ];

  saveClients(exampleClients);
}

export function useClients() {
  const [clients, setClients] = useState<Client[]>([]);
  const [tokens, setTokens] = useState<APIToken[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    seedExampleClients();
    setClients(loadClients());
    setTokens(loadTokens());
    setLoading(false);
  }, []);

  const createClient = useCallback((data: ClientFormData): Client | null => {
    const existingClients = loadClients();
    const duplicate = existingClients.find(
      (c) => c.organizationName.toLowerCase() === data.organizationName.toLowerCase() && !c.deletedAt
    );
    
    if (duplicate) {
      toast({
        title: "Error",
        description: "A client with this organization name already exists",
        variant: "destructive",
      });
      return null;
    }

    const now = new Date().toISOString();
    const newClient: Client = {
      id: generateId(),
      organizationName: data.organizationName,
      status: data.status,
      contractStartDate: data.contractStartDate || null,
      notes: data.notes || null,
      primaryContactName: data.primaryContactName || null,
      primaryContactEmail: data.primaryContactEmail || null,
      primaryContactPhone: data.primaryContactPhone || null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
    };

    const updated = [...existingClients, newClient];
    saveClients(updated);
    setClients(updated);
    
    toast({
      title: "Success",
      description: `Client "${newClient.organizationName}" has been created`,
    });
    
    return newClient;
  }, []);

  const updateClient = useCallback((id: string, data: ClientFormData): Client | null => {
    const existingClients = loadClients();
    const duplicate = existingClients.find(
      (c) => 
        c.id !== id && 
        c.organizationName.toLowerCase() === data.organizationName.toLowerCase() && 
        !c.deletedAt
    );
    
    if (duplicate) {
      toast({
        title: "Error",
        description: "A client with this organization name already exists",
        variant: "destructive",
      });
      return null;
    }

    const updated = existingClients.map((client) => {
      if (client.id === id) {
        return {
          ...client,
          organizationName: data.organizationName,
          status: data.status,
          contractStartDate: data.contractStartDate || null,
          notes: data.notes || null,
          primaryContactName: data.primaryContactName || null,
          primaryContactEmail: data.primaryContactEmail || null,
          primaryContactPhone: data.primaryContactPhone || null,
          updatedAt: new Date().toISOString(),
        };
      }
      return client;
    });

    saveClients(updated);
    setClients(updated);
    
    toast({
      title: "Success",
      description: "Client has been updated",
    });
    
    return updated.find((c) => c.id === id) || null;
  }, []);

  const deleteClient = useCallback((id: string): void => {
    const existingClients = loadClients();
    const client = existingClients.find((c) => c.id === id);
    
    const updated = existingClients.map((c) => {
      if (c.id === id) {
        return { ...c, deletedAt: new Date().toISOString() };
      }
      return c;
    });

    saveClients(updated);
    setClients(updated);
    
    toast({
      title: "Deleted",
      description: `Client "${client?.organizationName}" has been archived`,
    });
  }, []);

  const restoreClient = useCallback((id: string): void => {
    const existingClients = loadClients();
    const client = existingClients.find((c) => c.id === id);
    
    const updated = existingClients.map((c) => {
      if (c.id === id) {
        return { ...c, deletedAt: null, updatedAt: new Date().toISOString() };
      }
      return c;
    });

    saveClients(updated);
    setClients(updated);
    
    toast({
      title: "Restored",
      description: `Client "${client?.organizationName}" has been restored`,
    });
  }, []);

  const permanentDeleteClient = useCallback((id: string): void => {
    const existingClients = loadClients();
    const updated = existingClients.filter((c) => c.id !== id);
    saveClients(updated);
    setClients(updated);
    
    toast({
      title: "Permanently Deleted",
      description: "Client has been permanently removed",
    });
  }, []);

  const bulkDelete = useCallback((ids: string[]): void => {
    const existingClients = loadClients();
    const updated = existingClients.map((c) => {
      if (ids.includes(c.id)) {
        return { ...c, deletedAt: new Date().toISOString() };
      }
      return c;
    });

    saveClients(updated);
    setClients(updated);
    
    toast({
      title: "Deleted",
      description: `${ids.length} client(s) have been archived`,
    });
  }, []);

  const bulkUpdateStatus = useCallback((ids: string[], status: ClientStatus): void => {
    const existingClients = loadClients();
    const updated = existingClients.map((c) => {
      if (ids.includes(c.id)) {
        return { ...c, status, updatedAt: new Date().toISOString() };
      }
      return c;
    });

    saveClients(updated);
    setClients(updated);
    
    toast({
      title: "Updated",
      description: `${ids.length} client(s) status changed to ${status}`,
    });
  }, []);

  const getClient = useCallback((id: string): Client | undefined => {
    return clients.find((c) => c.id === id);
  }, [clients]);

  // API Token methods
  const generateAPIToken = useCallback((clientId: string, name: string, abilities: string[]): APIToken => {
    const existingTokens = loadTokens();
    const newToken: APIToken = {
      id: generateId(),
      clientId,
      token: generateToken(),
      name,
      abilities,
      createdAt: new Date().toISOString(),
      lastUsedAt: null,
      revokedAt: null,
    };

    const updated = [...existingTokens, newToken];
    saveTokens(updated);
    setTokens(updated);
    
    toast({
      title: "Token Generated",
      description: "API token has been created. Make sure to copy it now!",
    });
    
    return newToken;
  }, []);

  const revokeToken = useCallback((tokenId: string): void => {
    const existingTokens = loadTokens();
    const updated = existingTokens.map((t) => {
      if (t.id === tokenId) {
        return { ...t, revokedAt: new Date().toISOString() };
      }
      return t;
    });

    saveTokens(updated);
    setTokens(updated);
    
    toast({
      title: "Token Revoked",
      description: "API token has been revoked",
    });
  }, []);

  const getClientTokens = useCallback((clientId: string): APIToken[] => {
    return tokens.filter((t) => t.clientId === clientId && !t.revokedAt);
  }, [tokens]);

  const activeClients = clients.filter((c) => !c.deletedAt);
  const archivedClients = clients.filter((c) => c.deletedAt);
  const activeCount = activeClients.filter((c) => c.status === "Active").length;

  return {
    clients: activeClients,
    archivedClients,
    activeCount,
    loading,
    createClient,
    updateClient,
    deleteClient,
    restoreClient,
    permanentDeleteClient,
    bulkDelete,
    bulkUpdateStatus,
    getClient,
    generateAPIToken,
    revokeToken,
    getClientTokens,
  };
}
