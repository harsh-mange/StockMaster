import { StatusBadge } from "../StatusBadge";

export default function StatusBadgeExample() {
  return (
    <div className="p-6 flex flex-wrap gap-3 bg-background">
      <StatusBadge status="DRAFT" />
      <StatusBadge status="WAITING" />
      <StatusBadge status="READY" />
      <StatusBadge status="DONE" />
      <StatusBadge status="CANCELED" />
    </div>
  );
}
