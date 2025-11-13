import type { PropsWithChildren, ReactNode } from "react";

import { cn } from "@/core/utils/cn";

type CardProps = PropsWithChildren<{
  className?: string;
  image?: ReactNode;
  accent?: "terra" | "forest" | "prairie";
}>;

const accentVariants = {
  terra: "shadow-[0_30px_60px_-40px_rgba(194,83,58,0.65)]",
  forest: "shadow-[0_30px_60px_-40px_rgba(45,95,63,0.55)]",
  prairie: "shadow-[0_30px_60px_-40px_rgba(74,157,95,0.45)]",
};

export function Card({ className, children, image, accent = "forest" }: CardProps) {
  return (
    <article
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-[32px] border border-white/80 bg-white/95 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-soft",
        accentVariants[accent],
        className,
      )}
    >
      {image ? <div className="relative h-56 overflow-hidden">{image}</div> : null}
      <div className="flex flex-1 flex-col gap-5 px-6 pb-8 pt-6">{children}</div>
    </article>
  );
}


