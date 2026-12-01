"use client";

export function SkipLink() {
  return (
    <a
      className="skip-link"
      href="#main"
      onMouseDown={(event) => event.preventDefault()}
    >
      Skip to content
    </a>
  );
}
