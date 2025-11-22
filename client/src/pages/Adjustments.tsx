import { FilterBar } from "@/components/FilterBar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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

const LOCATIONS = ["Main-A1", "Main-A2", "Main-C1", "Prod-B1", "Prod-B2"];
const REASONS = ["Physical count variance", "Damaged goods", "Quality issue", "Inventory adjustment"];

export default function Adjustments() {
  const { toast } = useToast();
  const [locationFilter, setLocationFilter] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [formData, setFormData] = useState({
    location: "",
    reason: "",
    items: "",
  });

  const [adjustments, setAdjustments] = useState([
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
  ]);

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
          onClick={() => setShowAddDialog(true)}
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

      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Create New Adjustment</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="location">Location</Label>
              <Select value={formData.location} onValueChange={(value) => setFormData({ ...formData, location: value })}>
                <SelectTrigger id="location" data-testid="input-adjustment-location">
                  <SelectValue placeholder="Select a location" />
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
              <Label htmlFor="reason">Reason</Label>
              <Select value={formData.reason} onValueChange={(value) => setFormData({ ...formData, reason: value })}>
                <SelectTrigger id="reason" data-testid="input-adjustment-reason">
                  <SelectValue placeholder="Select a reason" />
                </SelectTrigger>
                <SelectContent>
                  {REASONS.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="items">Number of Items</Label>
              <Input
                id="items"
                type="number"
                placeholder="e.g., 3"
                value={formData.items}
                onChange={(e) => setFormData({ ...formData, items: e.target.value })}
                data-testid="input-adjustment-items"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (!formData.location || !formData.reason || !formData.items) {
                  toast({
                    title: "Error",
                    description: "Please fill all fields",
                    variant: "destructive",
                  });
                  return;
                }
                const newAdjustment = {
                  id: String(adjustments.length + 1),
                  reference: `ADJ-${new Date().toISOString().split('T')[0].replace(/-/g, '')}-${String(adjustments.length + 1).padStart(3, '0')}`,
                  location: formData.location,
                  reason: formData.reason,
                  itemCount: parseInt(formData.items) || 0,
                  createdAt: new Date().toLocaleString(),
                  createdBy: "Current User",
                };
                setAdjustments([...adjustments, newAdjustment]);
                toast({
                  title: "Adjustment Created",
                  description: `Adjustment for ${formData.location} has been created`,
                });
                setFormData({ location: "", reason: "", items: "" });
                setShowAddDialog(false);
              }}
              data-testid="button-adjustment-submit"
            >
              Create Adjustment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
