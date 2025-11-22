import { FilterBar } from "@/components/FilterBar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { StatusBadge } from "@/components/StatusBadge";
import { Plus, ArrowRight } from "lucide-react";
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

const LOCATIONS = ["Main-A1", "Main-A2", "Main-C1", "Prod-B1", "Prod-B2"];

export default function Transfers() {
  const { toast } = useToast();
  const [statusFilter, setStatusFilter] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [formData, setFormData] = useState({
    fromLocation: "",
    toLocation: "",
    items: "",
    itemDetails: [{ productSku: "", quantity: "" }],
  });

  const [transfers, setTransfers] = useState([
    {
      id: "1",
      reference: "TRF-20251122-045",
      fromLocation: "Main-A1",
      toLocation: "Prod-B1",
      status: "DONE" as DocumentStatus,
      itemCount: 1,
      items: [{ productSku: "STEEL-001", productName: "Steel Plate 10mm", quantity: 10 }],
      createdAt: "2025-11-22 11:20",
    },
    {
      id: "2",
      reference: "TRF-20251122-046",
      fromLocation: "Main-C1",
      toLocation: "Main-C2",
      status: "WAITING" as DocumentStatus,
      itemCount: 2,
      items: [
        { productSku: "FRAME-002", productName: "Door Frame Assembly", quantity: 5 },
        { productSku: "PAINT-003", productName: "Industrial Paint White", quantity: 3 },
      ],
      createdAt: "2025-11-22 16:00",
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
          <h1 className="text-2xl font-semibold mb-2">Internal Transfers</h1>
          <p className="text-muted-foreground">Move stock between locations</p>
        </div>
        <Button 
          className="rounded-xl" 
          data-testid="button-create-transfer"
          onClick={() => setShowAddDialog(true)}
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
              <TableHead className="font-medium">Items Details</TableHead>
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
                <TableCell>
                  <div className="text-xs space-y-1">
                    {transfer.items && transfer.items.length > 0 ? (
                      transfer.items.map((item, idx) => (
                        <div key={idx} className="text-muted-foreground">
                          {item.productSku}: {item.quantity} units
                        </div>
                      ))
                    ) : (
                      <span className="text-muted-foreground">{transfer.itemCount} items</span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <StatusBadge status={transfer.status} />
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">
                  {transfer.createdAt}
                </TableCell>
                <TableCell className="text-right">
                  {transfer.status === "DRAFT" && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="rounded-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        const updated = transfers.map(t => t.id === transfer.id ? { ...t, status: "WAITING" as DocumentStatus } : t);
                        setTransfers(updated);
                        toast({
                          title: "Status Updated",
                          description: `Transfer ${transfer.reference} is now WAITING`,
                        });
                      }}
                      data-testid={`button-waiting-${transfer.id}`}
                    >
                      Confirm
                    </Button>
                  )}
                  {transfer.status === "WAITING" && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="rounded-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        const updated = transfers.map(t => t.id === transfer.id ? { ...t, status: "DONE" as DocumentStatus } : t);
                        setTransfers(updated);
                        toast({
                          title: "Status Updated",
                          description: `Transfer ${transfer.reference} is now DONE`,
                        });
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

      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Create New Transfer</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="from">From Location</Label>
              <Select value={formData.fromLocation} onValueChange={(value) => setFormData({ ...formData, fromLocation: value })}>
                <SelectTrigger id="from" data-testid="input-transfer-from">
                  <SelectValue placeholder="Select from location" />
                </SelectTrigger>
                <SelectContent>
                  {LOCATIONS.map((loc) => (
                    <SelectItem key={loc} value={loc}>
                      {loc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="to">To Location</Label>
              <Select value={formData.toLocation} onValueChange={(value) => setFormData({ ...formData, toLocation: value })}>
                <SelectTrigger id="to" data-testid="input-transfer-to">
                  <SelectValue placeholder="Select to location" />
                </SelectTrigger>
                <SelectContent>
                  {LOCATIONS.map((loc) => (
                    <SelectItem key={loc} value={loc}>
                      {loc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="items">Items to Transfer</Label>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {formData.itemDetails.map((item, idx) => (
                  <div key={idx} className="flex gap-2">
                    <Input
                      placeholder="Product SKU"
                      value={item.productSku}
                      onChange={(e) => {
                        const updated = [...formData.itemDetails];
                        updated[idx].productSku = e.target.value;
                        setFormData({ ...formData, itemDetails: updated });
                      }}
                      className="text-sm"
                      data-testid={`input-transfer-sku-${idx}`}
                    />
                    <Input
                      placeholder="Qty"
                      type="number"
                      value={item.quantity}
                      onChange={(e) => {
                        const updated = [...formData.itemDetails];
                        updated[idx].quantity = e.target.value;
                        setFormData({ ...formData, itemDetails: updated });
                      }}
                      className="text-sm w-16"
                      data-testid={`input-transfer-qty-${idx}`}
                    />
                  </div>
                ))}
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-2 w-full"
                onClick={() => {
                  setFormData({
                    ...formData,
                    itemDetails: [...formData.itemDetails, { productSku: "", quantity: "" }],
                  });
                }}
                data-testid="button-add-item"
              >
                + Add Item
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (!formData.fromLocation || !formData.toLocation || formData.itemDetails.length === 0 || formData.itemDetails.some(i => !i.productSku || !i.quantity)) {
                  toast({
                    title: "Error",
                    description: "Please fill all fields",
                    variant: "destructive",
                  });
                  return;
                }
                const newTransfer = {
                  id: String(transfers.length + 1),
                  reference: `TRF-${new Date().toISOString().split('T')[0].replace(/-/g, '')}-${String(transfers.length + 45).padStart(3, '0')}`,
                  fromLocation: formData.fromLocation,
                  toLocation: formData.toLocation,
                  status: "DRAFT" as DocumentStatus,
                  itemCount: formData.itemDetails.length,
                  items: formData.itemDetails.map(item => ({
                    productSku: item.productSku,
                    productName: item.productSku,
                    quantity: parseInt(item.quantity) || 0,
                  })),
                  createdAt: new Date().toLocaleString(),
                };
                setTransfers([...transfers, newTransfer]);
                toast({
                  title: "Transfer Created",
                  description: `Transfer from ${formData.fromLocation} to ${formData.toLocation} has been created`,
                });
                setFormData({ fromLocation: "", toLocation: "", items: "", itemDetails: [{ productSku: "", quantity: "" }] });
                setShowAddDialog(false);
              }}
              data-testid="button-transfer-submit"
            >
              Create Transfer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
