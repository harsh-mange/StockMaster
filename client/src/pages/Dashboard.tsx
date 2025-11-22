import { KPICard } from "@/components/KPICard";
import { FilterBar } from "@/components/FilterBar";
import {
  Package,
  AlertTriangle,
  XCircle,
  FileText,
  Truck,
  ArrowRightLeft,
} from "lucide-react";
import { useState } from "react";

export default function Dashboard() {
  const [warehouseFilter, setWarehouseFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  // todo: remove mock functionality
  const kpis = [
    {
      label: "Total Products in Stock",
      value: "1,345",
      icon: Package,
      trend: "up" as const,
    },
    {
      label: "Low Stock Items",
      value: 12,
      icon: AlertTriangle,
      warning: true,
      trend: "down" as const,
    },
    {
      label: "Out of Stock Items",
      value: 3,
      icon: XCircle,
      warning: true,
    },
    {
      label: "Pending Receipts",
      value: 2,
      icon: FileText,
      trend: "neutral" as const,
    },
    {
      label: "Pending Deliveries",
      value: 4,
      icon: Truck,
    },
  ];

  const filters = [
    {
      label: "All Warehouses",
      value: "warehouse",
      options: [
        { label: "All Warehouses", value: "all" },
        { label: "Main Warehouse", value: "main" },
        { label: "Production", value: "production" },
      ],
      onChange: setWarehouseFilter,
    },
    {
      label: "All Categories",
      value: "category",
      options: [
        { label: "All Categories", value: "all" },
        { label: "Raw Materials", value: "raw" },
        { label: "Finished Goods", value: "finished" },
        { label: "Components", value: "components" },
      ],
      onChange: setCategoryFilter,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your inventory and operations
        </p>
      </div>

      <FilterBar
        searchPlaceholder="Search products, SKUs..."
        onSearchChange={(value) => console.log("Search:", value)}
        filters={filters}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {kpis.map((kpi) => (
          <KPICard key={kpi.label} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card backdrop-blur-xl border border-card-border rounded-2xl p-6">
          <h3 className="text-lg font-medium mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { action: "Receipt RCPT-001 validated", time: "2 hours ago", type: "receipt" },
              { action: "Transfer TRF-045 completed", time: "4 hours ago", type: "transfer" },
              { action: "Low stock alert: STEEL-001", time: "6 hours ago", type: "alert" },
            ].map((activity, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                <div>
                  <p className="text-sm">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card backdrop-blur-xl border border-card-border rounded-2xl p-6">
          <h3 className="text-lg font-medium mb-4">Pending Actions</h3>
          <div className="space-y-4">
            {[
              { title: "Validate Receipt RCPT-002", count: 50, subtitle: "items" },
              { title: "Process Delivery DO-123", count: 30, subtitle: "items" },
              { title: "Approve Transfer TRF-046", count: 15, subtitle: "items" },
            ].map((action, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                <div>
                  <p className="text-sm">{action.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {action.count} {action.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
