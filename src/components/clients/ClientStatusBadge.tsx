import { Badge } from "@/components/ui/badge";
import { ClientStatus } from "@/types/client";
import { cn } from "@/lib/utils";

interface ClientStatusBadgeProps {
  status: ClientStatus;
  className?: string;
}

export function ClientStatusBadge({ status, className }: ClientStatusBadgeProps) {
  const variants: Record<ClientStatus, string> = {
    Active: "bg-success/10 text-success border-success/20 hover:bg-success/20",
    Trial: "bg-warning/10 text-warning border-warning/20 hover:bg-warning/20",
    Inactive: "bg-muted text-muted-foreground border-muted-foreground/20 hover:bg-muted/80",
  };

  return (
    <Badge 
      variant="outline" 
      className={cn(variants[status], className)}
    >
      {status}
    </Badge>
  );
}
