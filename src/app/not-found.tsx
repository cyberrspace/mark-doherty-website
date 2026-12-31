import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Page not found | Mark Doherty",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="container-page py-28 lg:py-44">
      <h1 className="text-6xl text-forest lg:text-8xl">Page not found</h1>
      <p className="mt-6 max-w-[50ch] text-lg">
        This address does not match a page on the site.
      </p>
      <div className="mt-9 flex flex-wrap gap-4">
        <ButtonLink href="/">Go to the homepage</ButtonLink>
        <ButtonLink href="/blog" variant="outline">
          Browse the blog
        </ButtonLink>
      </div>
    </div>
  );
}
