import { cn } from "@/lib/utils";

type Status = 'completed' | 'in-progress' | 'pending' | 'assigned';

const statusConfig: Record<Status, { label: string; className: string }> = {
  completed: { label: 'Completed', className: 'status-completed' },
  'in-progress': { label: 'In Progress', className: 'status-in-progress' },
  pending: { label: 'Pending', className: 'status-pending' },
  assigned: { label: 'Assigned', className: 'status-completed' },
};

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  const config = statusConfig[status];
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", config.className, className)}>
      {config.label}
    </span>
  );
}
