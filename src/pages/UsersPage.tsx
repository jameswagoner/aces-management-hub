import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  UserPlus, 
  Upload, 
  Download, 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  BookOpen,
  Eye,
  ArrowUpDown,
  Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { SearchInput, FilterSelect, DataTablePagination, EmptyState } from "@/components/shared";
import { AddUserModal, CSVImportModal, AssignModulesModal } from "@/components/users";
import { useDataTable } from "@/hooks/useDataTable";
import { cn } from "@/lib/utils";

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  employeeId: string;
  department: string;
  role: string;
  status: "active" | "inactive" | "pending";
  completedModules: number;
  totalModules: number;
  hireDate: string;
}

const mockUsers: User[] = [
  { id: "usr_001", firstName: "John", lastName: "Smith", email: "john.smith@company.com", employeeId: "EMP001", department: "Operations", role: "Employee", status: "active", completedModules: 12, totalModules: 15, hireDate: "2024-03-15" },
  { id: "usr_002", firstName: "Sarah", lastName: "Johnson", email: "sarah.j@company.com", employeeId: "EMP002", department: "Engineering", role: "Manager", status: "active", completedModules: 8, totalModules: 10, hireDate: "2023-11-01" },
  { id: "usr_003", firstName: "Mike", lastName: "Wilson", email: "m.wilson@company.com", employeeId: "EMP003", department: "Sales", role: "Employee", status: "inactive", completedModules: 5, totalModules: 12, hireDate: "2024-01-20" },
  { id: "usr_004", firstName: "Emily", lastName: "Davis", email: "emily.davis@company.com", employeeId: "EMP004", department: "Marketing", role: "Supervisor", status: "active", completedModules: 10, totalModules: 10, hireDate: "2023-08-10" },
  { id: "usr_005", firstName: "James", lastName: "Brown", email: "james.b@company.com", employeeId: "EMP005", department: "HR", role: "Manager", status: "pending", completedModules: 0, totalModules: 8, hireDate: "2026-01-05" },
  { id: "usr_006", firstName: "Lisa", lastName: "Anderson", email: "l.anderson@company.com", employeeId: "EMP006", department: "Finance", role: "Employee", status: "active", completedModules: 7, totalModules: 9, hireDate: "2024-06-12" },
  { id: "usr_007", firstName: "Robert", lastName: "Taylor", email: "r.taylor@company.com", employeeId: "EMP007", department: "Operations", role: "Supervisor", status: "active", completedModules: 14, totalModules: 15, hireDate: "2022-09-01" },
  { id: "usr_008", firstName: "Jennifer", lastName: "Martinez", email: "j.martinez@company.com", employeeId: "EMP008", department: "Engineering", role: "Employee", status: "active", completedModules: 6, totalModules: 10, hireDate: "2024-04-18" },
];

const departments = [
  { value: "operations", label: "Operations" },
  { value: "engineering", label: "Engineering" },
  { value: "sales", label: "Sales" },
  { value: "marketing", label: "Marketing" },
  { value: "hr", label: "HR" },
  { value: "finance", label: "Finance" },
];

const roles = [
  { value: "employee", label: "Employee" },
  { value: "manager", label: "Manager" },
  { value: "supervisor", label: "Supervisor" },
  { value: "admin", label: "Admin" },
];

const statuses = [
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
  { value: "pending", label: "Pending" },
];

const UsersPage = () => {
  const navigate = useNavigate();
  const [addUserOpen, setAddUserOpen] = useState(false);
  const [csvImportOpen, setCSVImportOpen] = useState(false);
  const [assignModulesOpen, setAssignModulesOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<{ id: string; name: string } | null>(null);
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const openAssignModules = (userId: string, userName: string) => {
    setSelectedUser({ id: userId, name: userName });
    setAssignModulesOpen(true);
  };

  const openBulkAssign = () => {
    // For bulk assign, use first selected user's name as placeholder
    const firstSelectedId = Array.from(selectedRows)[0];
    const firstUser = mockUsers.find(u => u.id === firstSelectedId);
    if (firstUser) {
      setSelectedUser({ 
        id: "bulk", 
        name: `${selectedRows.size} selected user(s)` 
      });
      setAssignModulesOpen(true);
    }
  };

  const filteredByFilters = mockUsers.filter((user) => {
    if (departmentFilter !== "all" && user.department.toLowerCase() !== departmentFilter) return false;
    if (roleFilter !== "all" && user.role.toLowerCase() !== roleFilter) return false;
    if (statusFilter !== "all" && user.status !== statusFilter) return false;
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
    filteredData,
  } = useDataTable({
    data: filteredByFilters,
    searchKeys: ["firstName", "lastName", "email", "employeeId"],
  });

  const getStatusBadge = (status: User["status"]) => {
    const variants = {
      active: "bg-success/10 text-success border-success/20",
      inactive: "bg-muted text-muted-foreground border-muted",
      pending: "bg-warning/10 text-warning border-warning/20",
    };
    return (
      <Badge variant="outline" className={cn("capitalize", variants[status])}>
        {status}
      </Badge>
    );
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">User Management</h1>
          <p className="text-muted-foreground">Manage users and their training assignments</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setCSVImportOpen(true)}>
            <Upload className="h-4 w-4 mr-2" />
            Import CSV
          </Button>
          <Button onClick={() => setAddUserOpen(true)}>
            <UserPlus className="h-4 w-4 mr-2" />
            Add User
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search by name, email, or employee ID..."
          className="w-80"
        />
        <FilterSelect
          value={departmentFilter}
          onChange={setDepartmentFilter}
          options={departments}
          placeholder="Department"
          className="w-40"
        />
        <FilterSelect
          value={roleFilter}
          onChange={setRoleFilter}
          options={roles}
          placeholder="Role"
          className="w-36"
        />
        <FilterSelect
          value={statusFilter}
          onChange={setStatusFilter}
          options={statuses}
          placeholder="Status"
          className="w-32"
        />
        {selectedRows.size > 0 && (
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-sm text-muted-foreground">
              {selectedRows.size} selected
            </span>
            <Button variant="outline" size="sm" onClick={openBulkAssign}>
              <BookOpen className="h-4 w-4 mr-2" />
              Assign Training
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox
                  checked={isAllSelected}
                  onCheckedChange={toggleAllSelection}
                />
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  className="h-8 p-0 font-semibold hover:bg-transparent"
                  onClick={() => toggleSort("lastName")}
                >
                  User
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>Employee ID</TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  className="h-8 p-0 font-semibold hover:bg-transparent"
                  onClick={() => toggleSort("department")}
                >
                  Department
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Training Progress</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8}>
                  <EmptyState
                    icon={Users}
                    title="No users found"
                    description="Try adjusting your search or filters to find what you're looking for."
                    action={{
                      label: "Add User",
                      onClick: () => setAddUserOpen(true),
                    }}
                  />
                </TableCell>
              </TableRow>
            ) : (
              paginatedData.map((user) => (
                <TableRow key={user.id} className="cursor-pointer hover:bg-muted/50">
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={selectedRows.has(user.id)}
                      onCheckedChange={() => toggleRowSelection(user.id)}
                    />
                  </TableCell>
                  <TableCell onClick={() => navigate(`/users/${user.id}`)}>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-primary/10 text-primary text-sm">
                          {getInitials(user.firstName, user.lastName)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">
                          {user.firstName} {user.lastName}
                        </p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{user.employeeId}</TableCell>
                  <TableCell>{user.department}</TableCell>
                  <TableCell>{user.role}</TableCell>
                  <TableCell>{getStatusBadge(user.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-20 rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all"
                          style={{
                            width: `${(user.completedModules / user.totalModules) * 100}%`,
                          }}
                        />
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {user.completedModules}/{user.totalModules}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => navigate(`/users/${user.id}`)}>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit User
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => openAssignModules(user.id, `${user.firstName} ${user.lastName}`)}>
                          <BookOpen className="h-4 w-4 mr-2" />
                          Assign Training
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Deactivate
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        <DataTablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={pageSize}
          totalItems={filteredData.length}
          onPageChange={setCurrentPage}
          onPageSizeChange={setPageSize}
        />
      </div>

      <AddUserModal open={addUserOpen} onOpenChange={setAddUserOpen} />
      <CSVImportModal open={csvImportOpen} onOpenChange={setCSVImportOpen} />
      {selectedUser && (
        <AssignModulesModal
          open={assignModulesOpen}
          onOpenChange={setAssignModulesOpen}
          userId={selectedUser.id}
          userName={selectedUser.name}
        />
      )}
    </div>
  );
};

export default UsersPage;
