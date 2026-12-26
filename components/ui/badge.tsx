import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";

const badgeVariants = cva(
  "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md font-mono text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border border-border bg-secondary text-secondary-foreground",
        primary: "bg-primary text-primary-foreground",
        secondary:
          "border border-border bg-secondary text-muted-foreground hover:text-foreground",
        danger: "bg-red-500/15 text-red-400 border border-red-500/30",
        outline:
          "border border-primary/40 bg-primary/10 text-primary",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span";

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
