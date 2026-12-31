import Link from "next/link";
import { DesktopNav } from "@/components/navigation/desktop-nav";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { siteConfig } from "@/data/site-config";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-brown/15 bg-cream">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
        <Link
          href="/"
          className="whitespace-nowrap font-serif text-[1.75rem] font-semibold leading-none tracking-tight text-forest"
        >
          {siteConfig.name}
        </Link>
        <DesktopNav />
        <MobileNav />
      </div>
    </header>
  );
}
