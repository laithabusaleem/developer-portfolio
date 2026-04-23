import { siteConfig } from "@/lib/env";

type WebSite = {
  "@context": "https://schema.org";
  "@type": "WebSite";
  name: string;
  url: string;
  description: string;
  publisher: { "@type": "Organization"; name: string; url: string };
};

type BlogPost = {
  "@context": "https://schema.org";
  "@type": "BlogPosting";
  headline: string;
  datePublished: string;
  dateModified: string;
  author: { "@type": "Person"; name: string; url: string };
  description?: string;
  mainEntityOfPage: string;
  url: string;
};

export function WebSiteJsonLd() {
  const data: WebSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function BlogPostJsonLd(props: {
  title: string;
  description: string;
  path: string;
  published: Date;
  modified: Date;
}) {
  const data: BlogPost = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: props.title,
    datePublished: props.published.toISOString(),
    dateModified: props.modified.toISOString(),
    author: { "@type": "Person", name: siteConfig.author, url: siteConfig.url },
    description: props.description,
    mainEntityOfPage: `${siteConfig.url}${props.path}`,
    url: `${siteConfig.url}${props.path}`,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
