import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CategoryList } from "@/components/modules";
import { useModules } from "@/hooks/useModules";
import { useToast } from "@/hooks/use-toast";

const SettingsPage = () => {
  const { toast } = useToast();
  const { categories, updateCategory, reorderCategories } = useModules();
  const [activeTab, setActiveTab] = useState("categories");

  const handleUpdateCategory = async (id: string, data: any) => {
    await updateCategory(id, data);
    toast({
      title: "Category updated",
      description: "The category has been updated successfully.",
    });
  };

  const handleReorderCategories = async (newOrder: any[]) => {
    await reorderCategories(newOrder);
    toast({
      title: "Categories reordered",
      description: "The category order has been updated.",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your platform settings</p>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="categories">Module Categories</TabsTrigger>
          <TabsTrigger value="general">General</TabsTrigger>
        </TabsList>

        <TabsContent value="categories" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Module Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-6">
                Manage your training module categories. Click edit to modify, toggle to activate/deactivate.
              </p>
              <CategoryList
                categories={categories}
                onUpdate={handleUpdateCategory}
                onReorder={handleReorderCategories}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                General platform settings will be available here.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SettingsPage;
