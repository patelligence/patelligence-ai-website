import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "flex h-11 w-full rounded-lg border border-border bg-white/[0.03] px-4 text-sm text-foreground placeholder:text-muted/70 transition-colors",
          "focus-visible:outline-none focus-visible:border-brand-electric/60 focus-visible:bg-white/[0.05] focus-visible:ring-2 focus-visible:ring-brand-electric/20",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "aria-[invalid=true]:border-red-500/50 aria-[invalid=true]:focus-visible:ring-red-500/20",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
