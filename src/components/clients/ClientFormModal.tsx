import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Client, ClientFormData } from "@/types/client";
import { clientFormSchema, ClientFormSchema } from "@/lib/client-validation";
import { cn } from "@/lib/utils";

interface ClientFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  client?: Client | null;
  onSave: (data: ClientFormData) => Client | null;
  onSaveAndAddAnother?: (data: ClientFormData) => Client | null;
}

export function ClientFormModal({
  open,
  onOpenChange,
  client,
  onSave,
  onSaveAndAddAnother,
}: ClientFormModalProps) {
  const [loading, setLoading] = useState(false);
  const isEditing = !!client;

  const form = useForm<ClientFormSchema>({
    resolver: zodResolver(clientFormSchema),
    defaultValues: {
      organizationName: "",
      status: "Active",
      contractStartDate: null,
      notes: "",
      primaryContactName: "",
      primaryContactEmail: "",
      primaryContactPhone: "",
    },
  });

  useEffect(() => {
    if (open) {
      if (client) {
        form.reset({
          organizationName: client.organizationName,
          status: client.status,
          contractStartDate: client.contractStartDate,
          notes: client.notes || "",
          primaryContactName: client.primaryContactName || "",
          primaryContactEmail: client.primaryContactEmail || "",
          primaryContactPhone: client.primaryContactPhone || "",
        });
      } else {
        form.reset({
          organizationName: "",
          status: "Active",
          contractStartDate: null,
          notes: "",
          primaryContactName: "",
          primaryContactEmail: "",
          primaryContactPhone: "",
        });
      }
    }
  }, [client, open, form]);

  const handleSubmit = async (data: ClientFormSchema) => {
    setLoading(true);
    try {
      const formData: ClientFormData = {
        organizationName: data.organizationName,
        status: data.status,
        contractStartDate: data.contractStartDate,
        notes: data.notes || "",
        primaryContactName: data.primaryContactName || "",
        primaryContactEmail: data.primaryContactEmail || "",
        primaryContactPhone: data.primaryContactPhone || "",
      };
      const result = onSave(formData);
      if (result) {
        onOpenChange(false);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAndAddAnother = async () => {
    const valid = await form.trigger();
    if (!valid || !onSaveAndAddAnother) return;

    setLoading(true);
    try {
      const data = form.getValues();
      const formData: ClientFormData = {
        organizationName: data.organizationName,
        status: data.status,
        contractStartDate: data.contractStartDate,
        notes: data.notes || "",
        primaryContactName: data.primaryContactName || "",
        primaryContactEmail: data.primaryContactEmail || "",
        primaryContactPhone: data.primaryContactPhone || "",
      };
      const result = onSaveAndAddAnother(formData);
      if (result) {
        form.reset({
          organizationName: "",
          status: "Active",
          contractStartDate: null,
          notes: "",
          primaryContactName: "",
          primaryContactEmail: "",
          primaryContactPhone: "",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Client" : "Create New Client"}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            {/* Organization Details Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-muted-foreground border-b pb-2">
                Organization Details
              </h3>
              
              <FormField
                control={form.control}
                name="organizationName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Organization Name <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="Enter organization name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4 items-start">
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>
                        Status <span className="text-destructive">*</span>
                      </FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Active">Active</SelectItem>
                          <SelectItem value="Trial">Trial</SelectItem>
                          <SelectItem value="Inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="contractStartDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Contract Start Date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant="outline"
                              className={cn(
                                "pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value ? (
                                format(new Date(field.value), "PPP")
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value ? new Date(field.value) : undefined}
                            onSelect={(date) =>
                              field.onChange(date ? format(date, "yyyy-MM-dd") : null)
                            }
                            initialFocus
                            className="p-3 pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Notes</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Additional notes about this client..."
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Contact Information Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-muted-foreground border-b pb-2">
                Contact Information
              </h3>

              <FormField
                control={form.control}
                name="primaryContactName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Primary Contact Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter contact name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="primaryContactEmail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="contact@example.com"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="primaryContactPhone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone</FormLabel>
                      <FormControl>
                        <Input placeholder="(555) 123-4567" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <DialogFooter className="gap-2 sm:gap-0">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={loading}
              >
                Cancel
              </Button>
              {!isEditing && onSaveAndAddAnother && (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleSaveAndAddAnother}
                  disabled={loading}
                >
                  Save & Add Another
                </Button>
              )}
              <Button type="submit" disabled={loading}>
                {loading ? "Saving..." : isEditing ? "Save Changes" : "Create Client"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
