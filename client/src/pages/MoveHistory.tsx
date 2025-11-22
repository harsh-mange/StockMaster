import { FilterBar } from "@/components/FilterBar";
import { Badge } from "@/components/ui/badge";
import { ArrowUp, ArrowDown, RefreshCw } from "lucide-react";
import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function MoveHistory() {
  const [productFilter, setProductFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [movements, setMovements] = useState([
    {
      id: "1",
      product: "STEEL-001",
      productName: "Steel Plate 10mm",
      fromLocation: null,
      toLocation: "Main-A1",
      change: 50,
      reason: "Receipt RCPT-001",
      createdAt: "2025-11-22 09:35",
      type: "receipt",
    },
    {
      id: "2",
      product: "FRAME-002",
      productName: "Door Frame Assembly",
      fromLocation: "Main-A1",
      toLocation: "Prod-B1",
      change: 10,
      reason: "Transfer TRF-045",
      createdAt: "2025-11-22 11:25",
      type: "transfer",
    },
    {
      id: "3",
      product: "PAINT-003",
      productName: "Industrial Paint White",
      fromLocation: "Main-C1",
      toLocation: null,
      change: -15,
      reason: "Delivery DO-001",
      createdAt: "2025-11-22 13:10",
      type: "delivery",
    },
    {
      id: "4",
      product: "STEEL-001",
      productName: "Steel Plate 10mm",
      fromLocation: "Main-A1",
      toLocation: "Main-A1",
      change: -3,
      reason: "Adjustment ADJ-001 - damaged",
      createdAt: "2025-11-22 13:50",
      type: "adjustment",
    },
  ]);

  // Filter movements
  const filteredMovements = movements.filter(m => {
    const matchesSearch = m.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         m.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         m.reason.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesProduct = !productFilter || productFilter === "all" || m.product === productFilter;
    return matchesSearch && matchesProduct;
  });

  const filters = [
    {
      label: "All Products",
      value: "product",
      options: [
        { label: "All Products", value: "all" },
        { label: "STEEL-001", value: "steel-001" },
        { label: "FRAME-002", value: "frame-002" },
        { label: "PAINT-003", value: "paint-003" },
      ],
      onChange: setProductFilter,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-2">Move History</h1>
        <p className="text-muted-foreground">Complete stock movement audit trail</p>
      </div>

      <FilterBar
        searchPlaceholder="Search movements..."
        onSearchChange={setSearchQuery}
        filters={filters}
      />

      <div className="bg-card backdrop-blur-xl border border-card-border rounded-2xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="font-medium">Product</TableHead>
              <TableHead className="font-medium">From</TableHead>
              <TableHead className="font-medium">To</TableHead>
              <TableHead className="font-medium text-right">Change</TableHead>
              <TableHead className="font-medium">Reason</TableHead>
              <TableHead className="font-medium">Timestamp</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredMovements.map((movement) => (
              <TableRow
                key={movement.id}
                className="hover-elevate"
                data-testid={`row-movement-${movement.id}`}
              >
                <TableCell>
                  <div>
                    <p className="font-mono font-medium text-sm">{movement.product}</p>
                    <p className="text-xs text-muted-foreground">{movement.productName}</p>
                  </div>
                </TableCell>
                <TableCell className="text-sm">
                  {movement.fromLocation || <span className="text-muted-foreground">—</span>}
                </TableCell>
                <TableCell className="text-sm">
                  {movement.toLocation || <span className="text-muted-foreground">—</span>}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    {movement.change > 0 ? (
                      <ArrowUp className="w-4 h-4 text-chart-2" />
                    ) : movement.change < 0 ? (
                      <ArrowDown className="w-4 h-4 text-destructive" />
                    ) : (
                      <RefreshCw className="w-4 h-4 text-primary" />
                    )}
                    <span
                      className={`font-mono font-semibold ${
                        movement.change > 0
                          ? "text-chart-2"
                          : movement.change < 0
                          ? "text-destructive"
                          : "text-primary"
                      }`}
                    >
                      {movement.change > 0 ? "+" : ""}
                      {movement.change}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="rounded-full text-xs">
                      {movement.type}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{movement.reason}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">
                  {movement.createdAt}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
