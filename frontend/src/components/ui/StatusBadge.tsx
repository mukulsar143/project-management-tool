import clsx from "clsx";

type StatusBadgeProps = {
  status: string;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex rounded-md px-2 py-1 text-xs font-semibold",
        status === "active" && "bg-sky/10 text-sky",
        status === "completed" && "bg-mint/10 text-mint",
        status === "todo" && "bg-slate-200 text-slate-700",
        status === "in-progress" && "bg-lemon/30 text-yellow-800",
        status === "done" && "bg-mint/10 text-mint"
      )}
    >
      {status}
    </span>
  );
}
