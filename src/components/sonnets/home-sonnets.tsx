import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { TextLink } from "@/components/ui/text-link";
import { sonnets } from "@/data/sonnets";

export function HomeSonnets() {
  return (
    <section aria-labelledby="sonnets-title" className="paper">
      <div className="container-page grid gap-10 py-20 md:grid-cols-2 md:gap-16 lg:py-32">
        <Reveal>
          <h2 id="sonnets-title" className="text-5xl text-forest lg:text-6xl">
            Some Unique Sonnets
          </h2>
          <TextLink href="/sonnets" className="mt-5 text-forest">
            Read the sonnets
          </TextLink>
        </Reveal>
        <Reveal delay={0.1}>
          <ul>
            {sonnets.map((sonnet) => (
              <li key={sonnet.slug} className="border-b border-brown/25 first:border-t">
                <Link
                  href={`/sonnets#${sonnet.slug}`}
                  className="block py-3.5 font-serif text-3xl font-medium italic leading-tight text-brown transition-[padding,color] duration-300 hover:pl-3 hover:text-forest"
                >
                  {sonnet.title}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
