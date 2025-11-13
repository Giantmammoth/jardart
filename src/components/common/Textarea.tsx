import * as React from "react";

import { cn } from "@/core/utils/cn";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "min-h-[144px] w-full rounded-3xl border border-beige bg-white px-5 py-4 text-base text-gris-pierre transition focus-visible:border-vert-foret focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-vert-foret/20",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);

Textarea.displayName = "Textarea";


