import Link from "next/link";
import { ProfileIcon } from "@/components/ui/profile-icon";
import { SmartLink } from "@/components/ui/smart-link";
import { photoCredits } from "@/data/images";
import { navigation } from "@/data/navigation";
import { profileList, siteConfig } from "@/data/site-config";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-forest text-ivory">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr] md:gap-10 lg:py-20">
        <div>
          <p className="font-serif text-4xl font-semibold leading-none text-cream">
            {siteConfig.name}
          </p>
          <p className="mt-3 font-serif text-2xl italic">{siteConfig.tagline}</p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-5 inline-flex min-h-11 items-center break-all"
          >
            <span className="link-line pb-0.5">{siteConfig.email}</span>
          </a>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-2xl text-cream">Pages</h2>
          <ul className="mt-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-10 items-center decoration-gold underline-offset-4 hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-2xl text-cream">Find Mark online</h2>
          <ul className="mt-3">
            {profileList.map((profile) => (
              <li key={profile.id}>
                <SmartLink
                  href={profile.href}
                  aria-label={profile.accessibleLabel}
                  className="inline-flex min-h-10 items-center gap-3 decoration-gold underline-offset-4 hover:underline"
                >
                  <ProfileIcon id={profile.id} className="size-[1.125rem]" />
                  {profile.name}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/20">
        <div className="container-page py-6 text-sm">
          <p>© {siteConfig.name}. All rights reserved.</p>
          {photoCredits.length > 0 ? (
            <details className="mt-1">
              <summary className="inline-flex min-h-10 cursor-pointer items-center underline underline-offset-4">
                Photograph credits
              </summary>
              <ul className="grid gap-x-8 gap-y-1 pb-2 pt-1 md:grid-cols-2">
                {photoCredits.map(({ src, credit }) =>
                  credit ? (
                    <li key={src}>
                      “{credit.title}” by {credit.photographer},{" "}
                      <SmartLink
                        href={credit.licenceUrl}
                        className="underline underline-offset-2"
                      >
                        {credit.licence}
                      </SmartLink>
                      , cropped and resized
                    </li>
                  ) : null,
                )}
              </ul>
            </details>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
