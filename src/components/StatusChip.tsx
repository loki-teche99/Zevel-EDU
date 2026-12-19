import type { Status } from "@/lib/content";

const config: Record<Status, { label: string; className: string }> = {
  available: {
    label: "Available",
    className: "border-teal/40 bg-teal/10 text-[#0e7c6e]",
  },
  rollout: {
    label: "In rollout",
    className: "border-amber/50 bg-amber/15 text-[#8a6110]",
  },
  planned: {
    label: "Planned",
    className: "border-rule bg-paper-2 text-slate",
  },
};

export function StatusChip({ status }: { status: Status }) {
  const c = config[status];
  return (
    <span
      className={`eyebrow inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 ${c.className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {c.label}
    </span>
  );
}
