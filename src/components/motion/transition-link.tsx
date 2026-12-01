"use client";

import Link from "next/link";
import { type ComponentProps } from "react";
import { useRouteTransition } from "./provider";

export function TransitionLink({
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> & {
  href: string;
}) {
  const navigate = useRouteTransition();
  return (
    <Link
      href={href}
      {...props}
      onNavigate={(event) => {
        if (navigate(href)) event.preventDefault();
      }}
    />
  );
}
