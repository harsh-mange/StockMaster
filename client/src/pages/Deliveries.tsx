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

export default function Deliveries() {
  const { toast } = useToast();
  const [statusFilter, setStatusFilter] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [formData, setFormData] = useState({
    customer: "",
    items: "",
  });

  const [deliveries, setDeliveries] = useState([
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
  ]);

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
          onClick={() => setShowAddDialog(true)}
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
                  {delivery.status === "DRAFT" && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="rounded-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        const updated = deliveries.map(d => d.id === delivery.id ? { ...d, status: "WAITING" as DocumentStatus } : d);
                        setDeliveries(updated);
                        toast({
                          title: "Status Updated",
                          description: `Delivery ${delivery.reference} is now WAITING`,
                        });
                      }}
                      data-testid={`button-waiting-${delivery.id}`}
                    >
                      Confirm
                    </Button>
                  )}
                  {delivery.status === "WAITING" && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="rounded-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        const updated = deliveries.map(d => d.id === delivery.id ? { ...d, status: "READY" as DocumentStatus } : d);
                        setDeliveries(updated);
                        toast({
                          title: "Status Updated",
                          description: `Delivery ${delivery.reference} is now READY`,
                        });
                      }}
                      data-testid={`button-ready-${delivery.id}`}
                    >
                      Mark Ready
                    </Button>
                  )}
                  {delivery.status === "READY" && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="rounded-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        const updated = deliveries.map(d => d.id === delivery.id ? { ...d, status: "DONE" as DocumentStatus } : d);
                        setDeliveries(updated);
                        toast({
                          title: "Status Updated",
                          description: `Delivery ${delivery.reference} is now DONE`,
                        });
                      }}
                      data-testid={`button-complete-${delivery.id}`}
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
            <DialogTitle>Create New Delivery</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="customer">Customer</Label>
              <Input
                id="customer"
                placeholder="e.g., ABC Manufacturing"
                value={formData.customer}
                onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
                data-testid="input-delivery-customer"
              />
            </div>
            <div>
              <Label htmlFor="items">Number of Items</Label>
              <Input
                id="items"
                type="number"
                placeholder="e.g., 4"
                value={formData.items}
                onChange={(e) => setFormData({ ...formData, items: e.target.value })}
                data-testid="input-delivery-items"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (!formData.customer || !formData.items) {
                  toast({
                    title: "Error",
                    description: "Please fill all fields",
                    variant: "destructive",
                  });
                  return;
                }
                const newDelivery = {
                  id: String(deliveries.length + 1),
                  reference: `DO-${new Date().toISOString().split('T')[0].replace(/-/g, '')}-${String(deliveries.length + 1).padStart(3, '0')}`,
                  customer: formData.customer,
                  status: "DRAFT" as DocumentStatus,
                  itemCount: parseInt(formData.items) || 0,
                  createdAt: new Date().toLocaleString(),
                };
                setDeliveries([...deliveries, newDelivery]);
                toast({
                  title: "Delivery Created",
                  description: `Delivery to ${formData.customer} has been created`,
                });
                setFormData({ customer: "", items: "" });
                setShowAddDialog(false);
              }}
              data-testid="button-delivery-submit"
            >
              Create Delivery
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
