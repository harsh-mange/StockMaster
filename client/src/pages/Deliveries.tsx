import { FilterBar } from "@/components/FilterBar";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type DocumentStatus = "DRAFT" | "WAITING" | "READY" | "DONE" | "CANCELED";

export default function Deliveries() {
  const { toast } = useToast();
  const [statusFilter, setStatusFilter] = useState("");

  // todo: remove mock functionality
  const deliveries = [
    {
      id: "1",
      reference: "DO-20251122-001",
      customer: "ABC Manufacturing",
      status: "DONE" as DocumentStatus,
      itemCount: 4,
      createdAt: "2025-11-22 10:00",
    },
    {
      id: "2",
      reference: "DO-20251122-002",
      customer: "XYZ Construction",
      status: "READY" as DocumentStatus,
      itemCount: 2,
      createdAt: "2025-11-22 15:30",
    },
  ];

  const filters = [
    {
      label: "All Statuses",
      value: "status",
      options: [
        { label: "All Statuses", value: "all" },
        { label: "Draft", value: "DRAFT" },
        { label: "Ready", value: "READY" },
        { label: "Done", value: "DONE" },
      ],
      onChange: setStatusFilter,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Delivery Orders</h1>
          <p className="text-muted-foreground">Outgoing inventory shipments</p>
        </div>
        <Button 
          className="rounded-xl" 
          data-testid="button-create-delivery"
          onClick={() => toast({
            title: "Create Delivery",
            description: "Delivery creation form would open here",
          })}
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Delivery
        </Button>
      </div>

      <FilterBar
        searchPlaceholder="Search deliveries..."
        onSearchChange={(value) => console.log("Search:", value)}
        filters={filters}
      />

      <div className="bg-card backdrop-blur-xl border border-card-border rounded-2xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="font-medium">Reference</TableHead>
              <TableHead className="font-medium">Customer</TableHead>
              <TableHead className="font-medium">Items</TableHead>
              <TableHead className="font-medium">Status</TableHead>
              <TableHead className="font-medium">Created</TableHead>
              <TableHead className="font-medium text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {deliveries.map((delivery) => (
              <TableRow
                key={delivery.id}
                className="hover-elevate cursor-pointer"
                data-testid={`row-delivery-${delivery.id}`}
                onClick={() => console.log("View delivery:", delivery.reference)}
              >
                <TableCell className="font-mono font-medium">{delivery.reference}</TableCell>
                <TableCell>{delivery.customer}</TableCell>
                <TableCell className="font-mono">{delivery.itemCount}</TableCell>
                <TableCell>
                  <StatusBadge status={delivery.status} />
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">
                  {delivery.createdAt}
                </TableCell>
                <TableCell className="text-right">
                  {delivery.status === "READY" && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="rounded-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log("Process delivery:", delivery.reference);
                      }}
                      data-testid={`button-process-${delivery.id}`}
                    >
                      Process
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
