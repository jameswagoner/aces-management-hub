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
 import { Video } from "@/types/video";
 
 interface DeleteVideoDialogProps {
   open: boolean;
   onOpenChange: (open: boolean) => void;
   video: Video | null;
   onConfirm: () => void;
 }
 
 export function DeleteVideoDialog({
   open,
   onOpenChange,
   video,
   onConfirm,
 }: DeleteVideoDialogProps) {
   return (
     <AlertDialog open={open} onOpenChange={onOpenChange}>
       <AlertDialogContent>
         <AlertDialogHeader>
           <AlertDialogTitle>Delete Video</AlertDialogTitle>
           <AlertDialogDescription>
             Are you sure you want to delete "{video?.title}"? This action cannot be undone.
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