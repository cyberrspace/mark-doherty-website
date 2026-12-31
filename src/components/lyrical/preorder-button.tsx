import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { lyricalPreorderUrl } from "@/data/site-config";

export function PreorderButton() {
  return (
    <ButtonLink
      href={lyricalPreorderUrl}
      variant="gold"
      icon={<ArrowUpRight aria-hidden className="size-4" />}
    >
      Preorder Lyrical
    </ButtonLink>
  );
}
