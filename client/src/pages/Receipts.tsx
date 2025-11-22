import { FilterBar } from "@/components/FilterBar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { StatusBadge } from "@/components/StatusBadge";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

type DocumentStatus = "DRAFT" | "WAITING" | "READY" | "DONE" | "CANCELED";

const STATUSES: DocumentStatus[] = ["DRAFT", "WAITING", "READY", "DONE", "CANCELED"];

export default function Receipts() {
  const { toast } = useToast();
  const [statusFilter, setStatusFilter] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [formData, setFormData] = useState({
    supplier: "",
    items: "",
  });

  const [receipts, setReceipts] = useState([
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
  ]);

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
          onClick={() => setShowAddDialog(true)}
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
                        const updated = receipts.map(r => r.id === receipt.id ? { ...r, status: "WAITING" as DocumentStatus } : r);
                        setReceipts(updated);
                        toast({
                          title: "Status Updated",
                          description: `Receipt ${receipt.reference} is now WAITING`,
                        });
                      }}
                      data-testid={`button-validate-${receipt.id}`}
                    >
                      Validate
                    </Button>
                  )}
                  {receipt.status === "WAITING" && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="rounded-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        const updated = receipts.map(r => r.id === receipt.id ? { ...r, status: "READY" as DocumentStatus } : r);
                        setReceipts(updated);
                        toast({
                          title: "Status Updated",
                          description: `Receipt ${receipt.reference} is now READY`,
                        });
                      }}
                      data-testid={`button-ready-${receipt.id}`}
                    >
                      Mark Ready
                    </Button>
                  )}
                  {receipt.status === "READY" && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="rounded-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        const updated = receipts.map(r => r.id === receipt.id ? { ...r, status: "DONE" as DocumentStatus } : r);
                        setReceipts(updated);
                        toast({
                          title: "Status Updated",
                          description: `Receipt ${receipt.reference} is now DONE`,
                        });
                      }}
                      data-testid={`button-complete-${receipt.id}`}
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

      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Create New Receipt</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="supplier">Supplier</Label>
              <Input
                id="supplier"
                placeholder="e.g., Steel Supplies Ltd"
                value={formData.supplier}
                onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                data-testid="input-receipt-supplier"
              />
            </div>
            <div>
              <Label htmlFor="items">Number of Items</Label>
              <Input
                id="items"
                type="number"
                placeholder="e.g., 5"
                value={formData.items}
                onChange={(e) => setFormData({ ...formData, items: e.target.value })}
                data-testid="input-receipt-items"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (!formData.supplier || !formData.items) {
                  toast({
                    title: "Error",
                    description: "Please fill all fields",
                    variant: "destructive",
                  });
                  return;
                }
                const newReceipt = {
                  id: String(receipts.length + 1),
                  reference: `RCPT-${new Date().toISOString().split('T')[0].replace(/-/g, '')}-${String(receipts.length + 1).padStart(3, '0')}`,
                  supplier: formData.supplier,
                  status: "DRAFT" as DocumentStatus,
                  itemCount: parseInt(formData.items) || 0,
                  createdAt: new Date().toLocaleString(),
                };
                setReceipts([...receipts, newReceipt]);
                toast({
                  title: "Receipt Created",
                  description: `Receipt from ${formData.supplier} has been created`,
                });
                setFormData({ supplier: "", items: "" });
                setShowAddDialog(false);
              }}
              data-testid="button-receipt-submit"
            >
              Create Receipt
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
