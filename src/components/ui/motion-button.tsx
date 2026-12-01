"use client";

import { Children, type ComponentProps, type ReactNode } from "react";
import { LazyMotion, stagger, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { Button } from "./button";

const loadFeatures = () =>
  import("./motion-features").then((module) => module.default);
const AnimatedButton = m.create(Button);
const spring = { type: "spring", stiffness: 420, damping: 28 } as const;
const menuEase = [0.22, 1, 0.36, 1] as const;

export function MotionButton(props: ComponentProps<typeof AnimatedButton>) {
  const reduce = useReducedMotion();
  return (
    <LazyMotion features={loadFeatures} strict>
      <AnimatedButton
        {...props}
        whileHover={reduce ? undefined : { scale: 1.03 }}
        whileFocus={reduce ? undefined : { scale: 1.03 }}
        whileTap={
          reduce ? undefined : { scale: 0.97, transition: { duration: 0.1 } }
        }
        transition={spring}
      />
    </LazyMotion>
  );
}

export function MotionNav({
  open,
  children,
}: {
  open: boolean;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <LazyMotion features={loadFeatures} strict>
      <m.nav
        aria-label="Mobile navigation"
        initial={false}
        animate={open ? "open" : "closed"}
        variants={{
          open: {
            opacity: 1,
            transition: {
              duration: reduce ? 0.12 : 0.25,
              delayChildren: reduce ? 0 : stagger(0.04),
            },
          },
          closed: {
            opacity: 0,
            transition: {
              duration: reduce ? 0.12 : 0.2,
              delayChildren: reduce ? 0 : stagger(0.02, { from: "last" }),
            },
          },
        }}
      >
        {Children.map(children, (child) => (
          <m.div
            variants={{
              open: {
                opacity: 1,
                y: 0,
                transition: { duration: reduce ? 0.12 : 0.4, ease: menuEase },
              },
              closed: {
                opacity: 0,
                y: reduce ? 0 : 16,
                transition: { duration: reduce ? 0.12 : 0.2 },
              },
            }}
          >
            {child}
          </m.div>
        ))}
      </m.nav>
    </LazyMotion>
  );
}

export function MotionStatus({ message }: { message: string }) {
  const reduce = useReducedMotion();
  return (
    <LazyMotion features={loadFeatures} strict>
      <m.div
        className="toast"
        role="status"
        aria-live="polite"
        initial={false}
        animate={{ opacity: message ? 1 : 0, y: reduce || message ? 0 : 8 }}
        transition={{ duration: reduce ? 0.12 : 0.25 }}
      >
        {message}
      </m.div>
    </LazyMotion>
  );
}
