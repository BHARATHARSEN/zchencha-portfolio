"use client";

import Link from "next/link";
import { useRef, type ComponentProps } from "react";
import { useRouteTransition } from "./provider";

export function TransitionLink({
  href,
  onClick,
  ...props
}: Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> & {
  href: string;
}) {
  const navigate = useRouteTransition();
  const pointer = useRef<{ x: number; y: number } | undefined>(undefined);
  return (
    <Link
      href={href}
      {...props}
      onClick={(event) => {
        pointer.current = event.detail
          ? { x: event.clientX, y: event.clientY }
          : undefined;
        onClick?.(event);
      }}
      onNavigate={(event) => {
        if (navigate(href, pointer.current)) event.preventDefault();
      }}
    />
  );
}
