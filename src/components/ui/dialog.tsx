"use client";

import { useLayoutEffect, useRef, type ComponentProps } from "react";

/** Native top-layer version of the shadcn Dialog content primitive. */
export function Dialog({
  open,
  onClose,
  ...props
}: Omit<ComponentProps<"dialog">, "open" | "onClose"> & {
  open: boolean;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog ref={ref} data-slot="dialog-content" onClose={onClose} {...props} />
  );
}
