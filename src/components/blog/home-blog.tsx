import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { TextLink } from "@/components/ui/text-link";
import { displayTitle, getAllPosts } from "@/lib/blog";
import { formatDate } from "@/lib/dates";

export function HomeBlog() {
  const [latest, ...others] = getAllPosts();
  if (!latest) return null;

  return (
    <section
      aria-labelledby="blog-title"
      className="container-page grid gap-16 py-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-24 lg:py-32"
    >
      <Reveal>
        <h2 id="blog-title" className="text-2xl text-brown">
          Latest from the blog
        </h2>
        <article className="mt-5">
          {latest.image ? (
            <Image
              src={latest.image.src}
              alt={latest.image.alt}
              width={latest.image.width}
              height={latest.image.height}
              sizes="(min-width: 64rem) 42rem, 100vw"
              className="mb-8 h-auto w-full"
            />
          ) : null}
          <h3 className="text-5xl text-forest lg:text-6xl">
            <Link
              href={`/blog/${latest.slug}`}
              className="decoration-gold decoration-1 underline-offset-8 hover:underline"
            >
              {displayTitle(latest.title)}
            </Link>
          </h3>
          <p className="mt-5 text-brown">
            <time dateTime={latest.date}>{formatDate(latest.date)}</time>
          </p>
          {latest.excerpt ? (
            <p className="mt-4 max-w-[60ch] text-lg">{latest.excerpt}</p>
          ) : null}
          <ReadMore slug={latest.slug} title={latest.title} />
        </article>
      </Reveal>
      <Reveal delay={0.1}>
        <h3 className="text-2xl text-brown">Recent posts</h3>
        <ul className="mt-4">
          {others.slice(0, 3).map((post) => (
            <li key={post.slug} className="border-t border-brown/20">
              <Link href={`/blog/${post.slug}`} className="group block py-5">
                <span className="block font-serif text-2xl font-semibold leading-tight text-forest decoration-gold decoration-1 underline-offset-4 group-hover:underline">
                  {displayTitle(post.title)}
                </span>
                <time
                  dateTime={post.date}
                  className="mt-1.5 block text-[0.9375rem] text-brown"
                >
                  {formatDate(post.date)}
                </time>
              </Link>
            </li>
          ))}
        </ul>
        <TextLink href="/blog" className="mt-3 text-forest">
          All blog posts
        </TextLink>
      </Reveal>
    </section>
  );
}

function ReadMore({ slug, title }: { slug: string; title: string }) {
  return (
    <TextLink href={`/blog/${slug}`} className="mt-4 text-forest">
      Read more<span className="sr-only">: {title}</span>
    </TextLink>
  );
}
