import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Settings() {
  const { toast } = useToast();
  // todo: remove mock functionality
  const warehouses = [
    {
      id: "1",
      name: "Main Warehouse",
      code: "MAIN",
      address: "123 Industrial Blvd",
      locationCount: 3,
    },
    {
      id: "2",
      name: "Production",
      code: "PROD",
      address: "456 Factory Lane",
      locationCount: 3,
    },
  ];

  const locations = [
    { id: "1", warehouse: "Main Warehouse", name: "Zone A1", code: "MAIN-A1" },
    { id: "2", warehouse: "Main Warehouse", name: "Zone A2", code: "MAIN-A2" },
    { id: "3", warehouse: "Main Warehouse", name: "Zone C1", code: "MAIN-C1" },
    { id: "4", warehouse: "Production", name: "Zone B1", code: "PROD-B1" },
    { id: "5", warehouse: "Production", name: "Zone B2", code: "PROD-B2" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage warehouses and locations</p>
      </div>

      <Tabs defaultValue="warehouses" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="warehouses" data-testid="tab-warehouses">
            Warehouses
          </TabsTrigger>
          <TabsTrigger value="locations" data-testid="tab-locations">
            Locations
          </TabsTrigger>
        </TabsList>

        <TabsContent value="warehouses" className="space-y-4">
          <div className="flex justify-end">
            <Button 
              className="rounded-xl" 
              data-testid="button-add-warehouse"
              onClick={() => toast({
                title: "Add Warehouse",
                description: "Warehouse creation form would open here",
              })}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Warehouse
            </Button>
          </div>

          <div className="bg-card backdrop-blur-xl border border-card-border rounded-2xl overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="font-medium">Name</TableHead>
                  <TableHead className="font-medium">Code</TableHead>
                  <TableHead className="font-medium">Address</TableHead>
                  <TableHead className="font-medium">Locations</TableHead>
                  <TableHead className="font-medium text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {warehouses.map((warehouse) => (
                  <TableRow
                    key={warehouse.id}
                    className="hover-elevate"
                    data-testid={`row-warehouse-${warehouse.id}`}
                  >
                    <TableCell className="font-medium">{warehouse.name}</TableCell>
                    <TableCell className="font-mono">{warehouse.code}</TableCell>
                    <TableCell className="text-muted-foreground">{warehouse.address}</TableCell>
                    <TableCell className="font-mono">{warehouse.locationCount}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8"
                          onClick={() => console.log("Edit warehouse:", warehouse.id)}
                          data-testid={`button-edit-warehouse-${warehouse.id}`}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 text-destructive"
                          onClick={() => console.log("Delete warehouse:", warehouse.id)}
                          data-testid={`button-delete-warehouse-${warehouse.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="locations" className="space-y-4">
          <div className="flex justify-end">
            <Button 
              className="rounded-xl" 
              data-testid="button-add-location"
              onClick={() => toast({
                title: "Add Location",
                description: "Location creation form would open here",
              })}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Location
            </Button>
          </div>

          <div className="bg-card backdrop-blur-xl border border-card-border rounded-2xl overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="font-medium">Warehouse</TableHead>
                  <TableHead className="font-medium">Name</TableHead>
                  <TableHead className="font-medium">Code</TableHead>
                  <TableHead className="font-medium text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {locations.map((location) => (
                  <TableRow
                    key={location.id}
                    className="hover-elevate"
                    data-testid={`row-location-${location.id}`}
                  >
                    <TableCell>{location.warehouse}</TableCell>
                    <TableCell className="font-medium">{location.name}</TableCell>
                    <TableCell className="font-mono">{location.code}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8"
                          onClick={() => console.log("Edit location:", location.id)}
                          data-testid={`button-edit-location-${location.id}`}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 text-destructive"
                          onClick={() => console.log("Delete location:", location.id)}
                          data-testid={`button-delete-location-${location.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
