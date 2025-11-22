import { KPICard } from "../KPICard";
import { Package } from "lucide-react";

export default function KPICardExample() {
  return (
    <div className="p-6 space-y-4 bg-background">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <KPICard
          label="Total Products in Stock"
          value="1,345"
          icon={Package}
          trend="up"
        />
        <KPICard
          label="Low Stock Items"
          value={12}
          icon={Package}
          warning
          trend="down"
        />
        <KPICard
          label="Pending Receipts"
          value={2}
          icon={Package}
          trend="neutral"
        />
      </div>
    </div>
  );
}
