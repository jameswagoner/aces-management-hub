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
 import { Pdf } from "@/types/pdf";
 
 interface DeletePdfDialogProps {
   open: boolean;
   onOpenChange: (open: boolean) => void;
   pdf: Pdf | null;
   onConfirm: () => void;
 }
 
 export function DeletePdfDialog({
   open,
   onOpenChange,
   pdf,
   onConfirm,
 }: DeletePdfDialogProps) {
   return (
     <AlertDialog open={open} onOpenChange={onOpenChange}>
       <AlertDialogContent>
         <AlertDialogHeader>
           <AlertDialogTitle>Delete PDF</AlertDialogTitle>
           <AlertDialogDescription>
             Are you sure you want to delete "{pdf?.title}"? This action cannot be undone.
           </AlertDialogDescription>
         </AlertDialogHeader>
         <AlertDialogFooter>
           <AlertDialogCancel>Cancel</AlertDialogCancel>
           <AlertDialogAction
             onClick={onConfirm}
             className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
           >
             Delete
           </AlertDialogAction>
         </AlertDialogFooter>
       </AlertDialogContent>
     </AlertDialog>
   );
 }