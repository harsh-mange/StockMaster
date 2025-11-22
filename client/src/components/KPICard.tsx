import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface KPICardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
  warning?: boolean;
}

export function KPICard({ label, value, icon: Icon, trend, warning }: KPICardProps) {
  return (
    <Card className={cn(
      "p-6 backdrop-blur-xl",
      warning && "border-destructive/50 bg-destructive/5"
    )}>
      <div className="flex items-start justify-between mb-4">
        <div className={cn(
          "p-2.5 rounded-xl",
          warning ? "bg-destructive/10" : "bg-primary/10"
        )}>
          <Icon className={cn(
            "w-5 h-5",
            warning ? "text-destructive" : "text-primary"
          )} />
        </div>
        {trend && (
          <span className={cn(
            "text-xs font-medium px-2 py-1 rounded-full",
            trend === "up" && "bg-chart-2/10 text-chart-2",
            trend === "down" && "bg-destructive/10 text-destructive",
            trend === "neutral" && "bg-muted text-muted-foreground"
          )}>
            {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"}
          </span>
        )}
      </div>
      <div className="space-y-1">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className={cn(
          "text-3xl font-semibold font-mono",
          warning && "text-destructive"
        )} data-testid={`text-${label.toLowerCase().replace(/\s+/g, '-')}`}>
          {value}
        </p>
      </div>
    </Card>
  );
}
