import type { ComponentProps } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export function Button({
  className,
  variant = "quiet",
  asChild = false,
  ...props
}: ComponentProps<"button"> & {
  variant?: "quiet" | "orange" | "plain";
  asChild?: boolean;
}) {
  const Component = asChild ? Slot : "button";
  return (
    <Component
      data-slot="button"
      data-variant={variant}
      className={cn(
        variant !== "plain" && ["button", "button-" + variant],
        className,
      )}
      {...props}
    />
  );
}
