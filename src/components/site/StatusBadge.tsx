import { statusLabel, type ProjectStatus } from "@/content";

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={`status-${status} inline-flex items-center border px-2 py-1 label-mono`}>
      {statusLabel[status]}
    </span>
  );
}
