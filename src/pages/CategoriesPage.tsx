import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CategoryList } from "@/components/modules";
import { useModules } from "@/hooks/useModules";
import { useToast } from "@/hooks/use-toast";

const CategoriesPage = () => {
  const { toast } = useToast();
  const { categories, updateCategory, reorderCategories } = useModules();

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
        <h1 className="text-2xl font-bold">Module Categories</h1>
        <p className="text-muted-foreground">Manage your training module categories</p>
      </div>

      {/* Category List */}
      <Card>
        <CardHeader>
          <CardTitle>Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <CategoryList
            categories={categories}
            onUpdate={handleUpdateCategory}
            onReorder={handleReorderCategories}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default CategoriesPage;
