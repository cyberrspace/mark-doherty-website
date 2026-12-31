import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { SmartLink } from "@/components/ui/smart-link";

export function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <SmartLink
      href={href}
      className={`group inline-flex min-h-11 items-center gap-2 font-medium ${className}`}
    >
      <span className="link-line pb-0.5">{children}</span>
      <ArrowRight
        aria-hidden
        className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
      />
    </SmartLink>
  );
}
