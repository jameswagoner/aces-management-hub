import { FileText, Download, Calendar, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const templates = [
  { name: "Compliance Audit Report", description: "Full compliance status across all departments" },
  { name: "User Completion Summary", description: "Individual training completion details" },
  { name: "Training by Category", description: "Breakdown of training by OSHA categories" },
  { name: "Certificate Tracking", description: "Track issued and expiring certifications" },
];

const ReportsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Reports</h1>
          <p className="text-muted-foreground">Generate and schedule compliance reports</p>
        </div>
        <Button><Plus className="h-4 w-4 mr-2" />Custom Report</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {templates.map((template) => (
          <Card key={template.name} className="cursor-pointer hover:border-primary transition-colors">
            <CardHeader>
              <div className="flex items-start justify-between">
                <FileText className="h-10 w-10 text-primary" />
                <Button size="sm" variant="outline"><Download className="h-4 w-4 mr-1" />Generate</Button>
              </div>
              <CardTitle className="text-lg">{template.name}</CardTitle>
              <CardDescription>{template.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Calendar className="h-5 w-5" />Scheduled Reports</CardTitle></CardHeader>
        <CardContent><p className="text-muted-foreground">No scheduled reports. Set up recurring reports for automatic delivery.</p></CardContent>
      </Card>
    </div>
  );
};

export default ReportsPage;
