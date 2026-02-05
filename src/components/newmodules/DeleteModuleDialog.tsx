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
 import { Module } from "@/types/module.new";
 
 interface DeleteModuleDialogProps {
   open: boolean;
   onOpenChange: (open: boolean) => void;
   module: Module | null;
   onConfirm: () => void;
 }
 
 export function DeleteNewModuleDialog({
   open,
   onOpenChange,
   module,
   onConfirm,
 }: DeleteModuleDialogProps) {
   return (
     <AlertDialog open={open} onOpenChange={onOpenChange}>
       <AlertDialogContent>
         <AlertDialogHeader>
           <AlertDialogTitle>Delete Module</AlertDialogTitle>
           <AlertDialogDescription>
             Are you sure you want to delete "{module?.title}"? This action cannot be undone.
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