"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** "load" plays at once (hero text). "view" waits until scrolled into view. */
  when?: "view" | "load";
};

const visible = { opacity: 1, y: 0 };

export function Reveal({
  children,
  className,
  delay = 0,
  when = "view",
}: RevealProps) {
  const trigger =
    when === "load"
      ? { animate: visible }
      : {
          whileInView: visible,
          viewport: { once: true, margin: "0px 0px -8% 0px" },
        };

  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 0.61, 0.36, 1] }}
      {...trigger}
    >
      {children}
    </m.div>
  );
}
