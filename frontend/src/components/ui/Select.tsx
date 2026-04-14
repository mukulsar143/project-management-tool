import { forwardRef, SelectHTMLAttributes } from "react";
import clsx from "clsx";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  error?: string;
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className, error, label, children, ...props },
  ref
) {
  return (
    <label className="block">
      {label && <span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>}
      <select
        ref={ref}
        className={clsx(
          "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-sky focus:ring-2 focus:ring-sky/20",
          error && "border-coral focus:border-coral focus:ring-coral/20",
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error && <span className="mt-1 block text-sm text-coral">{error}</span>}
    </label>
  );
});
