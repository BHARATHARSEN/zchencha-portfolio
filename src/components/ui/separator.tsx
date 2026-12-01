import type { ComponentProps } from "react";

export function Separator(props: ComponentProps<"hr">) {
  return <hr data-slot="separator" aria-hidden="true" {...props} />;
}
