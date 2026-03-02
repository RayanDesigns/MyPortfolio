import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => (
  <input
    type={type}
    className={cn(
      "flex h-10 w-full rounded-lg border border-border bg-bg-elevated px-3.5 py-2 text-[14px] text-text-primary transition-all duration-200",
      "placeholder:text-text-tertiary",
      "focus:border-text-tertiary focus:outline-none focus:ring-1 focus:ring-text-tertiary/20 focus:shadow-[0_0_20px_-6px_rgba(212,212,216,0.1)]",
      "disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    ref={ref}
    {...props}
  />
));
Input.displayName = "Input";

export { Input };
