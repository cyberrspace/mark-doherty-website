import { ArrowUpRight } from "lucide-react";
import { ProfileIcon } from "@/components/ui/profile-icon";
import { Reveal } from "@/components/ui/reveal";
import { SmartLink } from "@/components/ui/smart-link";
import { profiles } from "@/data/site-config";

const items = [
  { profile: profiles.youtube, title: "Mark’s YouTube channel" },
  { profile: profiles.tpt, title: "Teachers Pay Teachers (TPT)" },
  { profile: profiles.bookdna, title: "Mark’s Book List on Book\u00a0DNA" },
];

export function HomeElsewhere() {
  return (
    <section
      aria-labelledby="elsewhere-title"
      className="border-t border-brown/20"
    >
      <Reveal className="container-page py-16 lg:py-24">
        <h2 id="elsewhere-title" className="text-4xl text-forest lg:text-5xl">
          Watch, teach, and read
        </h2>
        <ul className="mt-8 grid md:grid-cols-3 md:gap-10">
          {items.map(({ profile, title }) => (
            <li key={profile.id} className="border-t border-brown/25">
              <SmartLink
                href={profile.href}
                className="group flex min-h-20 items-center gap-4 py-5 text-forest"
              >
                <ProfileIcon id={profile.id} className="size-6 shrink-0" />
                <span className="font-serif text-2xl font-semibold leading-tight decoration-gold decoration-1 underline-offset-4 group-hover:underline">
                  {title}
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="ml-auto size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </SmartLink>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
