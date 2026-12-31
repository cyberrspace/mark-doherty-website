import type { ReactNode } from "react";

/** Marks text the client still has to supply. Disappears once it is added. */
export function MissingText({ children }: { children: ReactNode }) {
  return (
    <p className="border border-dashed border-brown/60 px-5 py-4 text-[0.9375rem] text-brown">
      <strong className="font-semibold">Placeholder.</strong> {children}
    </p>
  );
}
