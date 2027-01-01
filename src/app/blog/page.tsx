import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { displayTitle, getPostsByYear } from "@/lib/blog";
import { formatDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description:
    "Mark Doherty's blog, with reflections marking the solstices and equinoxes.",
  path: "/blog",
});

/** Laid out like an almanac, since most posts mark a solstice or equinox. */
export default function BlogPage() {
  return (
    <div className="lake-wash">
      <div className="container-page pb-20 pt-14 lg:pb-32 lg:pt-20">
        <h1 className="text-6xl text-forest sm:text-7xl lg:text-8xl">Blog</h1>
        <div className="mt-12 lg:mt-20">
          {getPostsByYear().map(({ year, posts }) => (
            <section
              key={year}
              aria-labelledby={`year-${year}`}
              className="grid gap-4 border-t border-gold py-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:gap-16 lg:py-14"
            >
              <h2
                id={`year-${year}`}
                className="text-5xl lining-nums text-brown lg:sticky lg:top-32 lg:self-start lg:text-7xl"
              >
                {year}
              </h2>
              <Reveal>
                <ul className="divide-y divide-brown/15">
                  {posts.map((post) => (
                    <li key={post.slug}>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="group grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8"
                      >
                        <span>
                          <span className="block font-serif text-[1.75rem] font-semibold leading-tight text-forest decoration-gold decoration-1 underline-offset-4 group-hover:underline lg:text-3xl">
                            {displayTitle(post.title)}
                          </span>
                          {post.excerpt ? (
                            <span className="mt-2 block max-w-[58ch]">
                              {post.excerpt}
                            </span>
                          ) : null}
                        </span>
                        <time
                          dateTime={post.date}
                          className="text-[0.9375rem] text-brown"
                        >
                          {formatDate(post.date, { month: "long", day: "numeric" })}
                        </time>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
