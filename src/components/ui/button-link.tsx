import type { ReactNode } from "react";
import { SmartLink } from "@/components/ui/smart-link";

const variants = {
  gold: "bg-gold text-charcoal hover:bg-ivory",
  forest: "bg-forest text-cream hover:bg-moss",
  outline:
    "border border-forest/50 text-forest hover:border-forest hover:bg-forest hover:text-cream",
  outlineLight:
    "border border-ivory/60 text-cream hover:border-ivory hover:bg-ivory hover:text-charcoal",
} as const;

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  icon?: ReactNode;
  "aria-label"?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "forest",
  icon,
  "aria-label": ariaLabel,
}: ButtonLinkProps) {
  return (
    <SmartLink
      href={href}
      aria-label={ariaLabel}
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[2px] px-6 py-3 text-[0.9375rem] font-medium leading-tight transition-colors duration-300 ${variants[variant]}`}
    >
      {children}
      {icon}
    </SmartLink>
  );
}
