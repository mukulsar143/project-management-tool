import { forwardRef, TextareaHTMLAttributes } from "react";
import clsx from "clsx";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, error, label, ...props },
  ref
) {
  return (
    <label className="block">
      {label && <span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>}
      <textarea
        ref={ref}
        className={clsx(
          "min-h-24 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-sky focus:ring-2 focus:ring-sky/20",
          error && "border-coral focus:border-coral focus:ring-coral/20",
          className
        )}
        {...props}
      />
      {error && <span className="mt-1 block text-sm text-coral">{error}</span>}
    </label>
  );
});
