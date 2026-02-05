 import { Check, ChevronsUpDown, Building2 } from "lucide-react";
 import { Button } from "@/components/ui/button";
 import { Label } from "@/components/ui/label";
 import {
   Command,
   CommandEmpty,
   CommandGroup,
   CommandInput,
   CommandItem,
   CommandList,
 } from "@/components/ui/command";
 import {
   Popover,
   PopoverContent,
   PopoverTrigger,
 } from "@/components/ui/popover";
 import { Badge } from "@/components/ui/badge";
 import { cn } from "@/lib/utils";
 import { Client } from "@/types/client";
 
 interface ClientAssignmentSelectProps {
   clients: Client[];
   selectedIds: string[];
   onChange: (ids: string[]) => void;
   disabled?: boolean;
 }
 
 export function ClientAssignmentSelect({
   clients,
   selectedIds,
   onChange,
   disabled = false,
 }: ClientAssignmentSelectProps) {
   const selectedClients = clients.filter((c) => selectedIds.includes(c.id));
 
   const toggleClient = (clientId: string) => {
     if (selectedIds.includes(clientId)) {
       onChange(selectedIds.filter((id) => id !== clientId));
     } else {
       onChange([...selectedIds, clientId]);
     }
   };
 
   const removeClient = (clientId: string) => {
     onChange(selectedIds.filter((id) => id !== clientId));
   };
 
   return (
     <div className="space-y-2">
       <Label>Assign to Clients</Label>
       <Popover>
         <PopoverTrigger asChild>
           <Button
             variant="outline"
             role="combobox"
             className="w-full justify-between h-11"
             disabled={disabled}
           >
             {selectedIds.length === 0 ? (
               <span className="text-muted-foreground">Select clients...</span>
             ) : (
               <span>{selectedIds.length} client(s) selected</span>
             )}
             <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
           </Button>
         </PopoverTrigger>
         <PopoverContent className="w-full p-0" align="start">
           <Command>
             <CommandInput placeholder="Search clients..." />
             <CommandList>
               <CommandEmpty>No clients found.</CommandEmpty>
               <CommandGroup>
                 {clients.map((client) => (
                   <CommandItem
                     key={client.id}
                     value={client.organizationName}
                     onSelect={() => toggleClient(client.id)}
                   >
                     <Check
                       className={cn(
                         "mr-2 h-4 w-4",
                         selectedIds.includes(client.id) ? "opacity-100" : "opacity-0"
                       )}
                     />
                     <Building2 className="mr-2 h-4 w-4 text-muted-foreground" />
                     {client.organizationName}
                   </CommandItem>
                 ))}
               </CommandGroup>
             </CommandList>
           </Command>
         </PopoverContent>
       </Popover>
 
       {selectedClients.length > 0 && (
         <div className="flex flex-wrap gap-2 pt-2">
           {selectedClients.map((client) => (
             <Badge
               key={client.id}
               variant="secondary"
               className="gap-1 pr-1"
             >
               {client.organizationName}
               <Button
                 type="button"
                 variant="ghost"
                 size="icon"
                 className="h-4 w-4 p-0 hover:bg-transparent"
                 onClick={() => removeClient(client.id)}
               >
                 <span className="sr-only">Remove</span>
                 ×
               </Button>
             </Badge>
           ))}
         </div>
       )}
     </div>
   );
 }