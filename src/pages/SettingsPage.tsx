import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { DepartmentModal, RoleModal } from "@/components/settings";
import { useToast } from "@/hooks/use-toast";

interface Department {
  id: string;
  name: string;
  description: string;
}

interface Role {
  id: string;
  name: string;
  description: string;
}

const initialDepartments: Department[] = [
  { id: "1", name: "Engineering", description: "Software development team" },
  { id: "2", name: "Sales", description: "Sales and business development" },
  { id: "3", name: "Marketing", description: "Marketing and communications" },
  { id: "4", name: "Human Resources", description: "HR and people operations" },
  { id: "5", name: "Finance", description: "Finance and accounting" },
];

const initialRoles: Role[] = [
  { id: "1", name: "Administrator", description: "Full system access" },
  { id: "2", name: "Manager", description: "Team management and reporting" },
  { id: "3", name: "Employee", description: "Standard user access" },
  { id: "4", name: "Contractor", description: "Limited external access" },
];

const SettingsPage = () => {
  const { toast } = useToast();
  const [departments, setDepartments] = useState<Department[]>(initialDepartments);
  const [roles, setRoles] = useState<Role[]>(initialRoles);

  const [departmentModalOpen, setDepartmentModalOpen] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState<Department | null>(null);

  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);

  const handleAddDepartment = () => {
    setEditingDepartment(null);
    setDepartmentModalOpen(true);
  };

  const handleEditDepartment = (department: Department) => {
    setEditingDepartment(department);
    setDepartmentModalOpen(true);
  };

  const handleSaveDepartment = (data: Omit<Department, "id"> & { id?: string }) => {
    if (data.id) {
      setDepartments((prev) =>
        prev.map((d) => (d.id === data.id ? { ...d, name: data.name, description: data.description } : d))
      );
      toast({ title: "Department updated", description: `${data.name} has been updated.` });
    } else {
      const newDepartment: Department = {
        id: Date.now().toString(),
        name: data.name,
        description: data.description,
      };
      setDepartments((prev) => [...prev, newDepartment]);
      toast({ title: "Department created", description: `${data.name} has been added.` });
    }
  };

  const handleDeleteDepartment = (id: string) => {
    const dept = departments.find((d) => d.id === id);
    setDepartments((prev) => prev.filter((d) => d.id !== id));
    toast({ title: "Department deleted", description: `${dept?.name} has been removed.` });
  };

  const handleAddRole = () => {
    setEditingRole(null);
    setRoleModalOpen(true);
  };

  const handleEditRole = (role: Role) => {
    setEditingRole(role);
    setRoleModalOpen(true);
  };

  const handleSaveRole = (data: Omit<Role, "id"> & { id?: string }) => {
    if (data.id) {
      setRoles((prev) =>
        prev.map((r) => (r.id === data.id ? { ...r, name: data.name, description: data.description } : r))
      );
      toast({ title: "Role updated", description: `${data.name} has been updated.` });
    } else {
      const newRole: Role = {
        id: Date.now().toString(),
        name: data.name,
        description: data.description,
      };
      setRoles((prev) => [...prev, newRole]);
      toast({ title: "Role created", description: `${data.name} has been added.` });
    }
  };

  const handleDeleteRole = (id: string) => {
    const role = roles.find((r) => r.id === id);
    setRoles((prev) => prev.filter((r) => r.id !== id));
    toast({ title: "Role deleted", description: `${role?.name} has been removed.` });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage platform configuration</p>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="departments">Departments</TabsTrigger>
          <TabsTrigger value="roles">Roles</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>Company Settings</CardTitle>
              <CardDescription>Configure your organization details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Company Name</Label>
                <Input defaultValue="ACES Corporation" />
              </div>
              <div className="space-y-2">
                <Label>Timezone</Label>
                <Input defaultValue="America/New_York" />
              </div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="departments">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Departments</CardTitle>
                <CardDescription>Manage organization departments</CardDescription>
              </div>
              <Button size="sm" onClick={handleAddDepartment}>
                <Plus className="h-4 w-4 mr-2" />
                Add Department
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="w-[100px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {departments.map((dept) => (
                    <TableRow key={dept.id}>
                      <TableCell className="font-medium">{dept.name}</TableCell>
                      <TableCell className="text-muted-foreground">{dept.description}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="icon" onClick={() => handleEditDepartment(dept)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteDepartment(dept.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roles">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Roles</CardTitle>
                <CardDescription>Manage user roles and permissions</CardDescription>
              </div>
              <Button size="sm" onClick={handleAddRole}>
                <Plus className="h-4 w-4 mr-2" />
                Add Role
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="w-[100px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {roles.map((role) => (
                    <TableRow key={role.id}>
                      <TableCell className="font-medium">{role.name}</TableCell>
                      <TableCell className="text-muted-foreground">{role.description}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="icon" onClick={() => handleEditRole(role)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteRole(role.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Configure automated reminders</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Training Reminders</p>
                  <p className="text-sm text-muted-foreground">Send reminders before due dates</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Overdue Alerts</p>
                  <p className="text-sm text-muted-foreground">Notify managers of overdue training</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Completion Notifications</p>
                  <p className="text-sm text-muted-foreground">Notify when training is completed</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>

      <DepartmentModal
        open={departmentModalOpen}
        onOpenChange={setDepartmentModalOpen}
        department={editingDepartment}
        onSave={handleSaveDepartment}
      />

      <RoleModal
        open={roleModalOpen}
        onOpenChange={setRoleModalOpen}
        role={editingRole}
        onSave={handleSaveRole}
      />
    </div>
  );
};

export default SettingsPage;
