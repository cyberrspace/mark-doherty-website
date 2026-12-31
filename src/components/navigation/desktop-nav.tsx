"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { useIsCurrent } from "@/components/navigation/use-current";
import { navigation, type NavItem } from "@/data/navigation";

const linkClass =
  "relative block py-3 text-[0.9375rem] text-charcoal transition-colors hover:text-forest after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:font-medium aria-[current=page]:text-forest aria-[current=page]:after:scale-x-100";

export function DesktopNav() {
  const isCurrent = useIsCurrent();

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-6 xl:gap-8">
        {navigation.map((item) =>
          item.children ? (
            <NavDropdown
              key={item.href}
              item={item}
              current={isCurrent(item.href)}
            />
          ) : (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                className={linkClass}
              >
                {item.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}

function NavDropdown({ item, current }: { item: NavItem; current: boolean }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <li
      className="relative flex items-center"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          buttonRef.current?.focus();
        }
      }}
    >
      <Link
        href={item.href}
        aria-current={current ? "page" : undefined}
        className={linkClass}
        onClick={() => setOpen(false)}
      >
        {item.label}
      </Link>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${item.label} menu`}
        onClick={() => setOpen((value) => !value)}
        className="flex size-8 items-center justify-center text-brown"
      >
        <ChevronDown
          aria-hidden
          className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div id={menuId} className="absolute left-0 top-full">
        <AnimatePresence>
          {open ? (
            <m.ul
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="w-80 border border-brown/15 bg-cream py-2 shadow-cover"
            >
              {item.children?.map((child) => (
                <li key={child.href}>
                  <Link
                    href={child.href}
                    onClick={() => setOpen(false)}
                    className="block px-5 py-2.5 text-[0.9375rem] leading-snug transition-colors hover:bg-ivory hover:text-forest focus-visible:-outline-offset-2"
                  >
                    {child.label}
                  </Link>
                </li>
              ))}
            </m.ul>
          ) : null}
        </AnimatePresence>
      </div>
    </li>
  );
}
