import { useState } from "react";
import { Search, Users, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
}

interface AssignUsersModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  moduleTitle: string;
  moduleId: string;
}

// Mock users for selection
const availableUsers: User[] = [
  { id: "usr_001", firstName: "John", lastName: "Smith", email: "john.smith@company.com", department: "Operations" },
  { id: "usr_002", firstName: "Sarah", lastName: "Johnson", email: "sarah.j@company.com", department: "Engineering" },
  { id: "usr_003", firstName: "Mike", lastName: "Wilson", email: "m.wilson@company.com", department: "Sales" },
  { id: "usr_004", firstName: "Emily", lastName: "Davis", email: "emily.davis@company.com", department: "Marketing" },
  { id: "usr_005", firstName: "James", lastName: "Brown", email: "james.b@company.com", department: "HR" },
  { id: "usr_006", firstName: "Lisa", lastName: "Anderson", email: "l.anderson@company.com", department: "Finance" },
  { id: "usr_007", firstName: "Robert", lastName: "Taylor", email: "r.taylor@company.com", department: "Operations" },
  { id: "usr_008", firstName: "Jennifer", lastName: "Martinez", email: "j.martinez@company.com", department: "Engineering" },
];

export const AssignUsersModal = ({ open, onOpenChange, moduleTitle, moduleId }: AssignUsersModalProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());

  const filteredUsers = availableUsers.filter((user) =>
    `${user.firstName} ${user.lastName} ${user.email}`.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleUser = (userId: string) => {
    const newSelected = new Set(selectedUsers);
    if (newSelected.has(userId)) {
      newSelected.delete(userId);
    } else {
      newSelected.add(userId);
    }
    setSelectedUsers(newSelected);
  };

  const toggleAll = () => {
    if (selectedUsers.size === filteredUsers.length) {
      setSelectedUsers(new Set());
    } else {
      setSelectedUsers(new Set(filteredUsers.map((u) => u.id)));
    }
  };

  const handleAssign = () => {
    toast({
      title: "Users assigned",
      description: `${selectedUsers.size} user(s) have been assigned to "${moduleTitle}"`,
    });
    setSelectedUsers(new Set());
    setSearchQuery("");
    onOpenChange(false);
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Assign Users to Module
          </DialogTitle>
          <DialogDescription>
            Select users to assign to <span className="font-medium">{moduleTitle}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {selectedUsers.size > 0 && (
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="gap-1">
                <Check className="h-3 w-3" />
                {selectedUsers.size} selected
              </Badge>
              <Button variant="ghost" size="sm" onClick={() => setSelectedUsers(new Set())}>
                Clear
              </Button>
            </div>
          )}

          <div className="border rounded-lg">
            <div className="flex items-center gap-3 p-3 border-b bg-muted/50">
              <Checkbox
                checked={selectedUsers.size === filteredUsers.length && filteredUsers.length > 0}
                onCheckedChange={toggleAll}
              />
              <span className="text-sm font-medium">Select all ({filteredUsers.length})</span>
            </div>
            <ScrollArea className="h-64">
              {filteredUsers.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  No users found
                </div>
              ) : (
                filteredUsers.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center gap-3 p-3 hover:bg-muted/50 cursor-pointer border-b last:border-b-0"
                    onClick={() => toggleUser(user.id)}
                  >
                    <Checkbox
                      checked={selectedUsers.has(user.id)}
                      onCheckedChange={() => toggleUser(user.id)}
                    />
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs">
                        {getInitials(user.firstName, user.lastName)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {user.firstName} {user.lastName}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {user.department}
                    </Badge>
                  </div>
                ))
              )}
            </ScrollArea>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleAssign} disabled={selectedUsers.size === 0}>
            Assign {selectedUsers.size > 0 && `(${selectedUsers.size})`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
