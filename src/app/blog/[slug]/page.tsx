import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/ui/json-ld";
import { MissingText } from "@/components/ui/missing-text";
import { TextLink } from "@/components/ui/text-link";
import { displayTitle, getAllPosts, getPost } from "@/lib/blog";
import { formatDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";
import { blogPostJsonLd } from "@/lib/structured-data";

// Every post is built ahead of time, so any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description:
      post.excerpt ??
      `A blog post by Mark Doherty, published ${formatDate(post.date)}.`,
    path: `/blog/${post.slug}`,
    article: { publishedTime: post.date },
    index: post.paragraphs !== null,
  });
}

export default async function BlogPostPage({
  params,
}: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const posts = getAllPosts();
  const index = posts.findIndex((item) => item.slug === slug);
  const post = posts[index];
  if (!post) notFound();

  const newer = posts[index - 1];
  const older = posts[index + 1];

  return (
    <div className="lake-wash">
      <article className="container-page pb-16 pt-10 lg:pb-24 lg:pt-14">
        <div className="mx-auto max-w-[46rem]">
          <Link
            href="/blog"
            className="inline-flex min-h-11 items-center gap-2 text-brown underline-offset-4 hover:underline"
          >
            <ArrowLeft aria-hidden className="size-4" />
            All blog posts
          </Link>
          <h1 className="mt-6 text-5xl text-forest sm:text-6xl lg:text-7xl">
            {displayTitle(post.title)}
          </h1>
          <p className="mt-6 text-brown">
            Mark Doherty,{" "}
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </p>
          {post.image ? (
            <Image
              src={post.image.src}
              alt={post.image.alt}
              width={post.image.width}
              height={post.image.height}
              sizes="(min-width: 48rem) 46rem, 100vw"
              loading="eager"
              className="mt-10 h-auto w-full"
            />
          ) : null}
          <div className="mt-10 space-y-6 border-t border-gold pt-10 text-lg leading-[1.85]">
            {post.paragraphs ? (
              post.paragraphs.map((paragraph, position) => (
                <p key={position} className="whitespace-pre-line">
                  {paragraph}
                </p>
              ))
            ) : (
              <MissingText>
                The original text of this post goes here, word for word.
              </MissingText>
            )}
          </div>
        </div>
      </article>
      <nav
        aria-label="More posts"
        className="border-t border-brown/20"
      >
        <div className="container-page grid gap-6 py-10 sm:grid-cols-2">
          <div>
            {older ? (
              <PostLink label="Older post" slug={older.slug} title={older.title} />
            ) : null}
          </div>
          <div className="sm:text-right">
            {newer ? (
              <PostLink label="Newer post" slug={newer.slug} title={newer.title} newer />
            ) : (
              <TextLink href="/blog" className="text-forest">
                All blog posts
              </TextLink>
            )}
          </div>
        </div>
      </nav>
      {post.paragraphs ? <JsonLd data={blogPostJsonLd(post)} /> : null}
    </div>
  );
}

function PostLink({
  label,
  slug,
  title,
  newer = false,
}: {
  label: string;
  slug: string;
  title: string;
  newer?: boolean;
}) {
  return (
    <Link href={`/blog/${slug}`} className="group inline-block py-2">
      <span className="inline-flex items-center gap-2 text-[0.9375rem] text-brown">
        {newer ? null : <ArrowLeft aria-hidden className="size-4" />}
        {label}
        {newer ? <ArrowRight aria-hidden className="size-4" /> : null}
      </span>
      <span className="mt-1 block font-serif text-2xl font-semibold leading-tight text-forest decoration-gold decoration-1 underline-offset-4 group-hover:underline">
        {displayTitle(title)}
      </span>
    </Link>
  );
}
