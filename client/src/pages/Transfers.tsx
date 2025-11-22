import { FilterBar } from "@/components/FilterBar";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { Plus, ArrowRight } from "lucide-react";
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

export default function Transfers() {
  const { toast } = useToast();
  const [statusFilter, setStatusFilter] = useState("");

  // todo: remove mock functionality
  const transfers = [
    {
      id: "1",
      reference: "TRF-20251122-045",
      fromLocation: "Main-A1",
      toLocation: "Prod-B1",
      status: "DONE" as DocumentStatus,
      itemCount: 1,
      createdAt: "2025-11-22 11:20",
    },
    {
      id: "2",
      reference: "TRF-20251122-046",
      fromLocation: "Main-C1",
      toLocation: "Main-C2",
      status: "WAITING" as DocumentStatus,
      itemCount: 2,
      createdAt: "2025-11-22 16:00",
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
          <h1 className="text-2xl font-semibold mb-2">Internal Transfers</h1>
          <p className="text-muted-foreground">Move stock between locations</p>
        </div>
        <Button 
          className="rounded-xl" 
          data-testid="button-create-transfer"
          onClick={() => toast({
            title: "Create Transfer",
            description: "Transfer creation form would open here",
          })}
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Transfer
        </Button>
      </div>

      <FilterBar
        searchPlaceholder="Search transfers..."
        onSearchChange={(value) => console.log("Search:", value)}
        filters={filters}
      />

      <div className="bg-card backdrop-blur-xl border border-card-border rounded-2xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="font-medium">Reference</TableHead>
              <TableHead className="font-medium">From → To</TableHead>
              <TableHead className="font-medium">Items</TableHead>
              <TableHead className="font-medium">Status</TableHead>
              <TableHead className="font-medium">Created</TableHead>
              <TableHead className="font-medium text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transfers.map((transfer) => (
              <TableRow
                key={transfer.id}
                className="hover-elevate cursor-pointer"
                data-testid={`row-transfer-${transfer.id}`}
                onClick={() => console.log("View transfer:", transfer.reference)}
              >
                <TableCell className="font-mono font-medium">{transfer.reference}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{transfer.fromLocation}</span>
                    <ArrowRight className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{transfer.toLocation}</span>
                  </div>
                </TableCell>
                <TableCell className="font-mono">{transfer.itemCount}</TableCell>
                <TableCell>
                  <StatusBadge status={transfer.status} />
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">
                  {transfer.createdAt}
                </TableCell>
                <TableCell className="text-right">
                  {transfer.status === "WAITING" && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="rounded-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log("Complete transfer:", transfer.reference);
                      }}
                      data-testid={`button-complete-${transfer.id}`}
                    >
                      Complete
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
