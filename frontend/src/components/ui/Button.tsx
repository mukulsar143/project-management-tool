import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger";
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex min-h-10 items-center justify-center rounded-md px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60",
        variant === "primary" && "bg-sky text-white hover:bg-blue-700",
        variant === "secondary" && "border border-slate-300 bg-white text-ink hover:bg-slate-100",
        variant === "danger" && "bg-coral text-white hover:bg-red-700",
        className
      )}
      {...props}
    />
  );
}
