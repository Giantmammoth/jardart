import * as React from "react";

import { cn } from "@/core/utils/cn";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-full border border-beige bg-white px-4 text-base text-gris-pierre transition focus-visible:border-vert-foret focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-vert-foret/20",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";


