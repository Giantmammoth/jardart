import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-vert-prairie disabled:pointer-events-none disabled:opacity-60 font-medium",
  {
    variants: {
      variant: {
        primary:
          "bg-terra-cuite text-ivoire shadow-card hover:bg-terra-cuite/90 px-6 py-3",
        outline:
          "border border-vert-foret text-vert-foret hover:bg-vert-foret/10 px-6 py-3",
        ghost:
          "text-vert-foret hover:bg-vert-foret/10 px-4 py-2 rounded-full",
      },
      size: {
        sm: "text-sm px-4 py-2",
        md: "text-base px-6 py-3",
        lg: "text-lg px-8 py-4",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);


