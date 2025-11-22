import { FilterBar } from "../FilterBar";

export default function FilterBarExample() {
  const filters = [
    {
      label: "All Warehouses",
      value: "warehouse",
      options: [
        { label: "All Warehouses", value: "all" },
        { label: "Main Warehouse", value: "main" },
        { label: "Production", value: "production" },
      ],
      onChange: (value: string) => console.log("Warehouse filter:", value),
    },
    {
      label: "All Categories",
      value: "category",
      options: [
        { label: "All Categories", value: "all" },
        { label: "Raw Materials", value: "raw" },
        { label: "Components", value: "components" },
      ],
      onChange: (value: string) => console.log("Category filter:", value),
    },
  ];

  return (
    <div className="p-6 bg-background">
      <FilterBar
        searchPlaceholder="Search products..."
        onSearchChange={(value) => console.log("Search:", value)}
        filters={filters}
      />
    </div>
  );
}
