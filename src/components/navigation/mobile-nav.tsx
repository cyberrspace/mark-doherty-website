"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useIsCurrent } from "@/components/navigation/use-current";
import { navigation } from "@/data/navigation";
import { siteConfig } from "@/data/site-config";

/**
 * A native modal dialog: the browser keeps focus inside it, closes it with
 * Escape and returns focus to the menu button.
 */
export function MobileNav() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isCurrent = useIsCurrent();
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    // Close if the window grows to the desktop layout while the menu is open.
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => desktop.matches && dialogRef.current?.close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="-mr-3 flex size-12 items-center justify-center text-forest"
      >
        <Menu aria-hidden className="size-7" strokeWidth={1.6} />
      </button>
      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        className="mobile-menu on-dark m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-forest text-cream"
      >
        <div className="container-page flex h-[4.5rem] items-center justify-between">
          <span className="font-serif text-[1.75rem] font-semibold leading-none tracking-tight">
            {siteConfig.name}
          </span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="-mr-3 flex size-12 items-center justify-center"
          >
            <X aria-hidden className="size-7" strokeWidth={1.6} />
          </button>
        </div>
        <nav aria-label="Mobile" className="container-page pb-12 pt-4">
          <ul>
            {navigation.map((item) => (
              <li key={item.href} className="border-t border-ivory/20 py-1.5">
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="block py-2.5 font-serif text-3xl font-semibold leading-tight aria-[current=page]:underline aria-[current=page]:decoration-gold aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
                >
                  {item.label}
                </Link>
                {item.children ? (
                  <ul className="pb-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={close}
                          className="flex min-h-11 items-center py-1.5 leading-snug text-ivory"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </div>
  );
}
