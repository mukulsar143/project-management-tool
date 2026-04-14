import { Button } from "./Button";

type PaginationProps = {
  page: number;
  count: number;
  hasNext: boolean;
  hasPrevious: boolean;
  onPageChange: (page: number) => void;
};

export function Pagination({ count, hasNext, hasPrevious, onPageChange, page }: PaginationProps) {
  if (count <= 10 && !hasNext && !hasPrevious) return null;

  return (
    <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
      <span className="text-sm text-slate-600">Page {page} · {count} total</span>
      <div className="flex gap-2">
        <Button variant="secondary" disabled={!hasPrevious} onClick={() => onPageChange(page - 1)}>
          Previous
        </Button>
        <Button variant="secondary" disabled={!hasNext} onClick={() => onPageChange(page + 1)}>
          Next
        </Button>
      </div>
    </div>
  );
}
