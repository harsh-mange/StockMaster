import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type DocumentStatus = "DRAFT" | "WAITING" | "READY" | "DONE" | "CANCELED";

interface StatusBadgeProps {
  status: DocumentStatus;
  className?: string;
}

const statusConfig = {
  DRAFT: {
    label: "Draft",
    className: "bg-muted text-muted-foreground",
  },
  WAITING: {
    label: "Waiting",
    className: "bg-primary/10 text-primary",
  },
  READY: {
    label: "Ready",
    className: "bg-chart-2/10 text-chart-2",
  },
  DONE: {
    label: "Done",
    className: "bg-chart-2/20 text-chart-2 font-medium",
  },
  CANCELED: {
    label: "Canceled",
    className: "bg-destructive/10 text-destructive",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge
      variant="secondary"
      className={cn("rounded-full px-3 py-1 text-xs", config.className, className)}
      data-testid={`badge-status-${status.toLowerCase()}`}
    >
      {config.label}
    </Badge>
  );
}
