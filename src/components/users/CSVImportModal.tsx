import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Upload, FileText, CheckCircle, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CSVImportModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type Step = "upload" | "mapping" | "preview" | "complete";

export function CSVImportModal({ open, onOpenChange }: CSVImportModalProps) {
  const { toast } = useToast();
  const [step, setStep] = useState<Step>("upload");
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleUpload = () => {
    if (!file) return;
    
    // Simulate upload progress
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 10;
      setProgress(currentProgress);
      if (currentProgress >= 100) {
        clearInterval(interval);
        setStep("mapping");
      }
    }, 200);
  };

  const handleMapping = () => {
    setStep("preview");
  };

  const handleImport = () => {
    // Simulate import
    setStep("complete");
    toast({
      title: "Import complete",
      description: "25 users have been imported successfully.",
    });
  };

  const handleClose = () => {
    setStep("upload");
    setFile(null);
    setProgress(0);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Import Users from CSV</DialogTitle>
          <DialogDescription>
            Upload a CSV file to bulk import users into the system.
          </DialogDescription>
        </DialogHeader>

        {step === "upload" && (
          <div className="py-6">
            <div className="border-2 border-dashed border-muted rounded-lg p-8 text-center">
              {!file ? (
                <>
                  <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-sm text-muted-foreground mb-4">
                    Drag and drop your CSV file here, or click to browse
                  </p>
                  <Label htmlFor="csv-upload" className="cursor-pointer">
                    <Button variant="outline" asChild>
                      <span>Choose File</span>
                    </Button>
                  </Label>
                  <Input
                    id="csv-upload"
                    type="file"
                    accept=".csv"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </>
              ) : (
                <>
                  <FileText className="h-12 w-12 mx-auto text-primary mb-4" />
                  <p className="font-medium">{file.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                  {progress > 0 && progress < 100 && (
                    <div className="mt-4 space-y-2">
                      <Progress value={progress} />
                      <p className="text-sm text-muted-foreground">
                        Uploading... {progress}%
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}

        {step === "mapping" && (
          <div className="py-6 space-y-4">
            <p className="text-sm text-muted-foreground">
              Map your CSV columns to user fields:
            </p>
            <div className="space-y-3">
              {["Name", "Email", "Employee ID", "Department", "Role"].map((field) => (
                <div key={field} className="flex items-center justify-between">
                  <span className="text-sm font-medium">{field}</span>
                  <select className="w-48 h-9 rounded-md border border-input bg-background px-3 text-sm">
                    <option>Column {field.charAt(0)}</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === "preview" && (
          <div className="py-6 space-y-4">
            <div className="flex items-center gap-2 p-3 bg-success/10 text-success rounded-lg">
              <CheckCircle className="h-5 w-5" />
              <span className="text-sm font-medium">25 valid records found</span>
            </div>
            <div className="flex items-center gap-2 p-3 bg-warning/10 text-warning rounded-lg">
              <AlertCircle className="h-5 w-5" />
              <span className="text-sm font-medium">2 records have warnings (duplicate emails)</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Review the data and click Import to proceed.
            </p>
          </div>
        )}

        {step === "complete" && (
          <div className="py-6 text-center">
            <CheckCircle className="h-16 w-16 mx-auto text-success mb-4" />
            <h3 className="text-lg font-semibold">Import Complete!</h3>
            <p className="text-sm text-muted-foreground">
              25 users have been successfully imported.
            </p>
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            {step === "complete" ? "Close" : "Cancel"}
          </Button>
          {step === "upload" && file && progress === 0 && (
            <Button onClick={handleUpload}>Upload</Button>
          )}
          {step === "mapping" && (
            <Button onClick={handleMapping}>Continue</Button>
          )}
          {step === "preview" && (
            <Button onClick={handleImport}>Import Users</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
