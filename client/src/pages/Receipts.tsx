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

export default function Receipts() {
  const { toast } = useToast();
  const [statusFilter, setStatusFilter] = useState("");

  // todo: remove mock functionality
  const receipts = [
    {
      id: "1",
      reference: "RCPT-20251122-001",
      supplier: "Steel Supplies Ltd",
      status: "DONE" as DocumentStatus,
      itemCount: 3,
      createdAt: "2025-11-22 09:30",
    },
    {
      id: "2",
      reference: "RCPT-20251122-002",
      supplier: "Component Distributors Inc",
      status: "WAITING" as DocumentStatus,
      itemCount: 5,
      createdAt: "2025-11-22 14:15",
    },
    {
      id: "3",
      reference: "RCPT-20251122-003",
      supplier: "Paint & Coatings Co",
      status: "DRAFT" as DocumentStatus,
      itemCount: 2,
      createdAt: "2025-11-22 16:45",
    },
  ];

  const filters = [
    {
      label: "All Statuses",
      value: "status",
      options: [
        { label: "All Statuses", value: "all" },
        { label: "Draft", value: "DRAFT" },
        { label: "Waiting", value: "WAITING" },
        { label: "Done", value: "DONE" },
      ],
      onChange: setStatusFilter,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Receipts</h1>
          <p className="text-muted-foreground">Incoming inventory receipts</p>
        </div>
        <Button 
          className="rounded-xl" 
          data-testid="button-create-receipt"
          onClick={() => toast({
            title: "Create Receipt",
            description: "Receipt creation form would open here",
          })}
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Receipt
        </Button>
      </div>

      <FilterBar
        searchPlaceholder="Search receipts..."
        onSearchChange={(value) => console.log("Search:", value)}
        filters={filters}
      />

      <div className="bg-card backdrop-blur-xl border border-card-border rounded-2xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="font-medium">Reference</TableHead>
              <TableHead className="font-medium">Supplier</TableHead>
              <TableHead className="font-medium">Items</TableHead>
              <TableHead className="font-medium">Status</TableHead>
              <TableHead className="font-medium">Created</TableHead>
              <TableHead className="font-medium text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {receipts.map((receipt) => (
              <TableRow
                key={receipt.id}
                className="hover-elevate cursor-pointer"
                data-testid={`row-receipt-${receipt.id}`}
                onClick={() => console.log("View receipt:", receipt.reference)}
              >
                <TableCell className="font-mono font-medium">{receipt.reference}</TableCell>
                <TableCell>{receipt.supplier}</TableCell>
                <TableCell className="font-mono">{receipt.itemCount}</TableCell>
                <TableCell>
                  <StatusBadge status={receipt.status} />
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">
                  {receipt.createdAt}
                </TableCell>
                <TableCell className="text-right">
                  {receipt.status === "DRAFT" && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="rounded-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log("Validate receipt:", receipt.reference);
                      }}
                      data-testid={`button-validate-${receipt.id}`}
                    >
                      Validate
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
