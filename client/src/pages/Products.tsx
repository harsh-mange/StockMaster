import { FilterBar } from "@/components/FilterBar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, AlertTriangle } from "lucide-react";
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

const CATEGORIES = ["Raw Materials", "Components", "Finished Goods"];

export default function Products() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [formData, setFormData] = useState({
    sku: "",
    name: "",
    category: "",
    uom: "",
    reorderPoint: "",
  });

  const [products, setProducts] = useState([
    {
      id: "1",
      sku: "STEEL-001",
      name: "Steel Plate 10mm",
      category: "Raw Materials",
      uom: "kg",
      totalStock: 450,
      reorderPoint: 100,
      locations: [
        { name: "Main-A1", stock: 250 },
        { name: "Main-A2", stock: 200 },
      ],
    },
    {
      id: "2",
      sku: "FRAME-002",
      name: "Door Frame Assembly",
      category: "Components",
      uom: "pcs",
      totalStock: 85,
      reorderPoint: 50,
      locations: [
        { name: "Prod-B1", stock: 60 },
        { name: "Prod-B2", stock: 25 },
      ],
    },
    {
      id: "3",
      sku: "PAINT-003",
      name: "Industrial Paint White",
      category: "Raw Materials",
      uom: "liter",
      totalStock: 25,
      reorderPoint: 50,
      locations: [{ name: "Main-C1", stock: 25 }],
    },
  ]);

  const filters = [
    {
      label: "Category",
      value: "category",
      options: [
        { label: "All Categories", value: "all" },
        { label: "Raw Materials", value: "Raw Materials" },
        { label: "Components", value: "Components" },
        { label: "Finished Goods", value: "Finished Goods" },
      ],
      onChange: setCategoryFilter,
    },
  ];

  // Filter products based on search and category
  const filteredProducts = products.filter((product) => {
    const matchesSearch = 
      product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !categoryFilter || categoryFilter === "all" || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Products</h1>
          <p className="text-muted-foreground">Manage your product inventory</p>
        </div>
        <Button 
          className="rounded-xl" 
          data-testid="button-add-product"
          onClick={() => setShowAddDialog(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </div>

      <FilterBar
        searchPlaceholder="Search by SKU or name..."
        onSearchChange={setSearchQuery}
        filters={filters}
      />

      <div className="bg-card backdrop-blur-xl border border-card-border rounded-2xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="font-medium">SKU</TableHead>
              <TableHead className="font-medium">Name</TableHead>
              <TableHead className="font-medium">Category</TableHead>
              <TableHead className="font-medium">UoM</TableHead>
              <TableHead className="font-medium text-right">Total Stock</TableHead>
              <TableHead className="font-medium text-right">Available</TableHead>
              <TableHead className="font-medium">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.map((product) => {
              const isLowStock = product.totalStock <= product.reorderPoint;
              const availableQty = Math.max(0, product.totalStock - 10); // Assume 10 reserved
              return (
                <TableRow
                  key={product.id}
                  className="hover-elevate cursor-pointer"
                  data-testid={`row-product-${product.id}`}
                  onClick={() => console.log("View product:", product.sku)}
                >
                  <TableCell className="font-mono font-medium">{product.sku}</TableCell>
                  <TableCell>{product.name}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="rounded-full">
                      {product.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{product.uom}</TableCell>
                  <TableCell className="text-right font-mono font-semibold">
                    {product.totalStock}
                  </TableCell>
                  <TableCell className="text-right font-mono font-semibold text-chart-2">
                    {availableQty}
                  </TableCell>
                  <TableCell>
                    {isLowStock ? (
                      <div className="flex items-center gap-2 text-destructive">
                        <AlertTriangle className="w-4 h-4" />
                        <span className="text-sm font-medium">Low Stock</span>
                      </div>
                    ) : (
                      <span className="text-sm text-chart-2">In Stock</span>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Product</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="sku">SKU</Label>
              <Input
                id="sku"
                placeholder="e.g., STEEL-001"
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                data-testid="input-product-sku"
              />
            </div>
            <div>
              <Label htmlFor="name">Product Name</Label>
              <Input
                id="name"
                placeholder="e.g., Steel Plate 10mm"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                data-testid="input-product-name"
              />
            </div>
            <div>
              <Label htmlFor="category">Category</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                <SelectTrigger id="category" data-testid="input-product-category">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="uom">Unit of Measure</Label>
              <Input
                id="uom"
                placeholder="e.g., kg"
                value={formData.uom}
                onChange={(e) => setFormData({ ...formData, uom: e.target.value })}
                data-testid="input-product-uom"
              />
            </div>
            <div>
              <Label htmlFor="reorder">Reorder Point</Label>
              <Input
                id="reorder"
                type="number"
                placeholder="e.g., 100"
                value={formData.reorderPoint}
                onChange={(e) => setFormData({ ...formData, reorderPoint: e.target.value })}
                data-testid="input-product-reorder"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (!formData.sku || !formData.name || !formData.category || !formData.uom) {
                  toast({
                    title: "Error",
                    description: "Please fill all required fields",
                    variant: "destructive",
                  });
                  return;
                }
                const newProduct = {
                  id: String(products.length + 1),
                  sku: formData.sku,
                  name: formData.name,
                  category: formData.category,
                  uom: formData.uom,
                  totalStock: 0,
                  reorderPoint: parseInt(formData.reorderPoint) || 0,
                  locations: [],
                };
                setProducts([...products, newProduct]);
                toast({
                  title: "Product Added",
                  description: `${formData.name} has been added successfully`,
                });
                setFormData({ sku: "", name: "", category: "", uom: "", reorderPoint: "" });
                setShowAddDialog(false);
              }}
              data-testid="button-add-product-submit"
            >
              Add Product
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
