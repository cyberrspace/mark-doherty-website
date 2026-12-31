"use client";

import { usePathname } from "next/navigation";

/** Returns a test for whether a menu address is the page being viewed. */
export function useIsCurrent() {
  const pathname = usePathname();
  return (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
}
