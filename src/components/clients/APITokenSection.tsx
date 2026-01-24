import { useState } from "react";
import { Copy, Key, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { APIToken } from "@/types/client";
import { toast } from "@/hooks/use-toast";
import { format } from "date-fns";

interface APITokenSectionProps {
  clientId: string;
  tokens: APIToken[];
  onGenerateToken: (clientId: string, name: string, abilities: string[]) => APIToken;
  onRevokeToken: (tokenId: string) => void;
}

const AVAILABLE_ABILITIES = [
  { value: "client:read", label: "Read Client Data" },
  { value: "client:update", label: "Update Client Data" },
];

export function APITokenSection({
  clientId,
  tokens,
  onGenerateToken,
  onRevokeToken,
}: APITokenSectionProps) {
  const [showGenerateDialog, setShowGenerateDialog] = useState(false);
  const [newToken, setNewToken] = useState<APIToken | null>(null);
  const [tokenName, setTokenName] = useState("");
  const [selectedAbilities, setSelectedAbilities] = useState<string[]>(["client:read"]);

  const handleGenerate = () => {
    if (!tokenName.trim()) {
      toast({
        title: "Error",
        description: "Please enter a token name",
        variant: "destructive",
      });
      return;
    }

    const token = onGenerateToken(clientId, tokenName, selectedAbilities);
    setNewToken(token);
    setTokenName("");
    setSelectedAbilities(["client:read"]);
  };

  const handleCopyToken = () => {
    if (newToken) {
      navigator.clipboard.writeText(newToken.token);
      toast({
        title: "Copied",
        description: "Token copied to clipboard",
      });
    }
  };

  const closeDialog = () => {
    setShowGenerateDialog(false);
    setNewToken(null);
    setTokenName("");
    setSelectedAbilities(["client:read"]);
  };

  const toggleAbility = (ability: string) => {
    setSelectedAbilities((prev) =>
      prev.includes(ability)
        ? prev.filter((a) => a !== ability)
        : [...prev, ability]
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">API Tokens</h3>
        <Button onClick={() => setShowGenerateDialog(true)} size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Generate Token
        </Button>
      </div>

      {tokens.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <Key className="mx-auto h-12 w-12 mb-4 opacity-50" />
          <p>No API tokens generated yet</p>
          <p className="text-sm">Generate a token to allow API access for this client</p>
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Abilities</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Last Used</TableHead>
              <TableHead className="w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tokens.map((token) => (
              <TableRow key={token.id}>
                <TableCell className="font-medium">{token.name}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {token.abilities.map((ability) => (
                      <Badge key={ability} variant="secondary" className="text-xs">
                        {ability}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell>{format(new Date(token.createdAt), "PP")}</TableCell>
                <TableCell>
                  {token.lastUsedAt
                    ? format(new Date(token.lastUsedAt), "PP")
                    : "Never"}
                </TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onRevokeToken(token.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <Dialog open={showGenerateDialog} onOpenChange={closeDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {newToken ? "Token Generated" : "Generate API Token"}
            </DialogTitle>
          </DialogHeader>

          {newToken ? (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Make sure to copy your token now. You won't be able to see it again!
              </p>
              <div className="flex gap-2">
                <Input
                  readOnly
                  value={newToken.token}
                  className="font-mono text-sm"
                />
                <Button variant="outline" onClick={handleCopyToken}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <DialogFooter>
                <Button onClick={closeDialog}>Done</Button>
              </DialogFooter>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="tokenName">Token Name</Label>
                <Input
                  id="tokenName"
                  placeholder="e.g., Production API"
                  value={tokenName}
                  onChange={(e) => setTokenName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Abilities</Label>
                <div className="space-y-2">
                  {AVAILABLE_ABILITIES.map((ability) => (
                    <div key={ability.value} className="flex items-center gap-2">
                      <Checkbox
                        id={ability.value}
                        checked={selectedAbilities.includes(ability.value)}
                        onCheckedChange={() => toggleAbility(ability.value)}
                      />
                      <Label htmlFor={ability.value} className="font-normal">
                        {ability.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={closeDialog}>
                  Cancel
                </Button>
                <Button onClick={handleGenerate}>Generate</Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
