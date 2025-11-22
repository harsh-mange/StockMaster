import { FilterBar } from "@/components/FilterBar";
import { Button } from "@/components/ui/button";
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

export default function Adjustments() {
  const { toast } = useToast();
  const [locationFilter, setLocationFilter] = useState("");

  // todo: remove mock functionality
  const adjustments = [
    {
      id: "1",
      reference: "ADJ-20251122-001",
      location: "Main-A1",
      reason: "Physical count variance",
      itemCount: 3,
      createdAt: "2025-11-22 13:45",
      createdBy: "Admin User",
    },
    {
      id: "2",
      reference: "ADJ-20251122-002",
      location: "Prod-B2",
      reason: "Damaged goods",
      itemCount: 1,
      createdAt: "2025-11-22 17:00",
      createdBy: "Warehouse Staff",
    },
  ];

  const filters = [
    {
      label: "All Locations",
      value: "location",
      options: [
        { label: "All Locations", value: "all" },
        { label: "Main-A1", value: "main-a1" },
        { label: "Prod-B2", value: "prod-b2" },
      ],
      onChange: setLocationFilter,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Stock Adjustments</h1>
          <p className="text-muted-foreground">Count-based inventory adjustments</p>
        </div>
        <Button 
          className="rounded-xl" 
          data-testid="button-create-adjustment"
          onClick={() => toast({
            title: "Create Adjustment",
            description: "Adjustment creation form would open here",
          })}
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Adjustment
        </Button>
      </div>

      <FilterBar
        searchPlaceholder="Search adjustments..."
        onSearchChange={(value) => console.log("Search:", value)}
        filters={filters}
      />

      <div className="bg-card backdrop-blur-xl border border-card-border rounded-2xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="font-medium">Reference</TableHead>
              <TableHead className="font-medium">Location</TableHead>
              <TableHead className="font-medium">Reason</TableHead>
              <TableHead className="font-medium">Items</TableHead>
              <TableHead className="font-medium">Created By</TableHead>
              <TableHead className="font-medium">Created</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {adjustments.map((adjustment) => (
              <TableRow
                key={adjustment.id}
                className="hover-elevate cursor-pointer"
                data-testid={`row-adjustment-${adjustment.id}`}
                onClick={() => console.log("View adjustment:", adjustment.reference)}
              >
                <TableCell className="font-mono font-medium">{adjustment.reference}</TableCell>
                <TableCell>{adjustment.location}</TableCell>
                <TableCell className="text-muted-foreground">{adjustment.reason}</TableCell>
                <TableCell className="font-mono">{adjustment.itemCount}</TableCell>
                <TableCell className="text-sm">{adjustment.createdBy}</TableCell>
                <TableCell className="text-muted-foreground text-sm">
                  {adjustment.createdAt}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
