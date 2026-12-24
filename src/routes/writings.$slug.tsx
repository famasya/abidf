import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import Markdown from "react-markdown";
import { getPostBySlug, getAlternatePost } from "../utils/writings";

const LANG_LABELS: Record<string, string> = { en: "EN", id: "ID" };
const LANG_LOCALES: Record<string, string> = { en: "en_US", id: "id_ID" };
const LANG_NAMES: Record<string, string> = { en: "English", id: "Bahasa Indonesia" };

export const Route = createFileRoute("/writings/$slug")({
  loader: ({ params }) => {
    const post = getPostBySlug(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const post = loaderData;
    const description = post.description ?? `Writing by Abid Famasya: ${post.title}`;
    const url = `https://abidf.com/writings/${post.slug}`;
    const alt = getAlternatePost(post);
    const locale = LANG_LOCALES[post.lang] ?? "en_US";

    const links: Array<Record<string, string>> = [
      {
        rel: "canonical",
        href: url,
      },
    ];
    if (alt) {
      links.push({
        rel: "alternate",
        hrefLang: alt.lang,
        href: `https://abidf.com/writings/${alt.slug}`,
      });
      links.push({
        rel: "alternate",
        hrefLang: post.lang,
        href: url,
      });
    }

    const meta: Array<Record<string, string>> = [
      { title: `${post.title} - Abid Famasya` },
      { name: "description", content: description },
      { name: "author", content: "Abid Famasya" },
      { property: "article:author", content: "Abid Famasya" },
      { property: "article:published_time", content: post.created_at },
      { property: "og:title", content: post.title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: url },
      { property: "og:locale", content: locale },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: post.title },
      { name: "twitter:description", content: description },
    ];
    if (alt) {
      meta.push({
        property: "og:locale:alternate",
        content: LANG_LOCALES[alt.lang] ?? "id_ID",
      });
    }

    const jsonLd: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description,
      author: {
        "@type": "Person",
        name: "Abid Famasya",
        url: "https://abidf.com",
      },
      publisher: {
        "@type": "Person",
        name: "Abid Famasya",
        url: "https://abidf.com",
      },
      datePublished: post.created_at,
      url,
      inLanguage: post.lang,
    };
    if (alt) {
      jsonLd.workTranslation = {
        "@type": "CreativeWork",
        name: alt.title,
        url: `https://abidf.com/writings/${alt.slug}`,
        inLanguage: alt.lang,
      };
    }

    return {
      meta,
      links,
      scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
    };
  },
  component: BlogPost,
  errorComponent: ({ error }) => (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-6 text-sm text-zinc-700">
      Error: {error.message}
    </div>
  ),
});

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function getTextFromChildren(children: React.ReactNode): string {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) return children.map(getTextFromChildren).join("");
  if (children && typeof children === "object" && "props" in children) {
    return getTextFromChildren(
      (children as { props: { children?: React.ReactNode } }).props.children,
    );
  }
  return "";
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function createHeading(Tag: "h1" | "h2" | "h3") {
  return function Heading({
    children,
    node: _node,
    ...props
  }: {
    children?: React.ReactNode;
    node?: unknown;
  }) {
    return (
      <Tag id={slugify(getTextFromChildren(children))} {...props}>
        {children}
      </Tag>
    );
  };
}

// ---------------------------------------------------------------------------
// Page component
// ---------------------------------------------------------------------------

function BlogPost() {
  const post = Route.useLoaderData();
  const alt = getAlternatePost(post);

  return (
    <article className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/writings"
          className="text-sm text-zinc-500 transition-colors hover:text-zinc-900"
        >
          &larr; Back to writings
        </Link>
        {alt && (
          <div className="inline-flex items-center rounded-md border border-zinc-200 bg-zinc-50 p-0.5 text-xs">
            <span className="rounded bg-white px-2 py-0.5 font-medium text-zinc-900 shadow-xs">
              {LANG_LABELS[post.lang]}
            </span>
            <Link
              to="/writings/$slug"
              params={{ slug: alt.slug }}
              title={`Read in ${LANG_NAMES[alt.lang] ?? alt.lang}`}
              className="rounded px-2 py-0.5 font-medium text-zinc-500 transition-colors hover:text-zinc-900"
            >
              {LANG_LABELS[alt.lang]}
            </Link>
          </div>
        )}
      </div>

      <header className="space-y-3 border-b border-zinc-200/80 pb-8">
        <time dateTime={post.created_at} className="block text-sm tabular-nums text-zinc-500">
          {new Date(post.created_at).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
        <h1 className="text-2xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-3xl">
          {post.title}
        </h1>
        {post.description && (
          <p className="text-[16px] leading-relaxed text-zinc-500">{post.description}</p>
        )}
      </header>

      <div className="prose max-w-none">
        <Markdown
          components={{
            h1: createHeading("h1"),
            h2: createHeading("h2"),
            h3: createHeading("h3"),
            a: ({ href, children, node: _node, ...props }) => (
              <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
                {children}
              </a>
            ),
          }}
        >
          {post.content}
        </Markdown>
      </div>

      <footer className="border-t border-zinc-200/80 pt-8">
        <Link
          to="/writings"
          className="text-sm text-zinc-500 transition-colors hover:text-zinc-900"
        >
          &larr; All writings
        </Link>
      </footer>
    </article>
  );
}
