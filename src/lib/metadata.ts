import type { Metadata } from "next";
import { siteConfig } from "@/data/site-config";

const socialImage = {
  url: "/images/social-preview.jpg",
  width: 1200,
  height: 630,
  alt: "A clear river bending past golden autumn trees below a mountain ridge",
};

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  article?: { publishedTime: string };
  /** Set to false for pages whose text has not been added yet. */
  index?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  article,
  index = true,
}: PageMetadata): Metadata {
  const fullTitle = path === "/" ? title : `${title} | ${siteConfig.name}`;
  const shared = {
    title: fullTitle,
    description,
    url: path,
    siteName: siteConfig.name,
    locale: "en_US",
    images: [socialImage],
  };

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: article
      ? { ...shared, type: "article", ...article, authors: [siteConfig.name] }
      : { ...shared, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [socialImage.url],
    },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
