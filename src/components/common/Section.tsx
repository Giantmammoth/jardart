import type { PropsWithChildren } from "react";

import { cn } from "@/core/utils/cn";

type SectionProps = PropsWithChildren<{
  id?: string;
  className?: string;
  subdued?: boolean;
}>;

export function Section({ id, className, subdued = false, children }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "section-padding relative overflow-hidden",
        subdued ? "bg-beige/40" : "bg-transparent",
        className,
      )}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">{children}</div>
    </section>
  );
}


