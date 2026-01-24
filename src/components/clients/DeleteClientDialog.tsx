import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Client } from "@/types/client";

interface DeleteClientDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  client: Client | null;
  onConfirm: () => void;
  permanent?: boolean;
}

export function DeleteClientDialog({
  open,
  onOpenChange,
  client,
  onConfirm,
  permanent = false,
}: DeleteClientDialogProps) {
  if (!client) return null;

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {permanent ? "Permanently Delete Client" : "Delete Client"}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {permanent ? (
              <>
                Are you sure you want to permanently delete{" "}
                <strong>{client.organizationName}</strong>? This action cannot be
                undone.
              </>
            ) : (
              <>
                Are you sure you want to delete{" "}
                <strong>{client.organizationName}</strong>? You can restore this
                client from the Archived tab later.
              </>
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {permanent ? "Delete Permanently" : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
