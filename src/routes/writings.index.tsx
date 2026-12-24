import { createFileRoute, Link } from "@tanstack/react-router";
import { type Post, getSortedPosts, getAlternatePost } from "../utils/writings";

const LANG_LABELS: Record<string, string> = { en: "EN", id: "ID" };

export const Route = createFileRoute("/writings/")({
  loader: () => getSortedPosts(),
  head: () => ({
    meta: [
      {
        title: "Writings - Abid Famasya",
      },
      {
        name: "description",
        content: "Writings by Abid Famasya on healthtech, research, and indie building.",
      },
      {
        property: "og:title",
        content: "Writings - Abid Famasya",
      },
      {
        property: "og:description",
        content: "Writings by Abid Famasya on healthtech, research, and indie building.",
      },
      {
        property: "og:url",
        content: "https://abidf.com/writings",
      },
      {
        name: "twitter:title",
        content: "Writings - Abid Famasya",
      },
      {
        name: "twitter:description",
        content: "Writings by Abid Famasya on healthtech, research, and indie building.",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://abidf.com/writings",
      },
    ],
  }),
  component: BlogIndex,
});

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function BlogIndex() {
  const posts = Route.useLoaderData();

  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
          Writings
        </h1>
        <p className="text-[15px] text-zinc-500">
          Notes on healthtech, NLP research, and building small software.
        </p>
      </header>

      {posts.length === 0 ? (
        <p className="text-sm text-zinc-500">No posts yet.</p>
      ) : (
        <ul className="divide-y divide-zinc-200/80 border-y border-zinc-200/80">
          {posts.map((post: Post) => {
            const alt = getAlternatePost(post);
            return (
              <li
                key={post.slug}
                className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to="/writings/$slug"
                      params={{ slug: post.slug }}
                      className="text-[16px] font-medium text-zinc-900 transition-colors hover:text-zinc-600"
                    >
                      {post.title}
                    </Link>
                    <span className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-600">
                      {LANG_LABELS[post.lang]}
                    </span>
                    {alt && (
                      <Link
                        to="/writings/$slug"
                        params={{ slug: alt.slug }}
                        className="rounded border border-transparent px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-400 transition-colors hover:border-zinc-200 hover:bg-zinc-50 hover:text-zinc-700"
                      >
                        {LANG_LABELS[alt.lang]}
                      </Link>
                    )}
                  </div>
                  {post.description && (
                    <p className="text-sm leading-relaxed text-zinc-500">{post.description}</p>
                  )}
                </div>
                <time
                  dateTime={post.created_at}
                  className="shrink-0 text-sm tabular-nums text-zinc-500"
                >
                  {formatDate(post.created_at)}
                </time>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
