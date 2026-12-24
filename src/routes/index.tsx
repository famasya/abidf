import { createFileRoute, Link } from "@tanstack/react-router";
import { type Post, getSortedPosts } from "../utils/writings";

export const Route = createFileRoute("/")({
  loader: () => getSortedPosts(),
  head: () => ({
    meta: [
      {
        title: "Abid Famasya",
      },
      {
        name: "description",
        content:
          "Abid Famasya writes code, leads tech nerds, and builds things at the intersection of healthtech and NLP.",
      },
      {
        property: "og:title",
        content: "Abid Famasya",
      },
      {
        property: "og:description",
        content:
          "Abid Famasya writes code, leads tech nerds, and builds things at the intersection of healthtech and NLP.",
      },
      {
        property: "og:url",
        content: "https://abidf.com/",
      },
      {
        name: "twitter:title",
        content: "Abid Famasya",
      },
      {
        name: "twitter:description",
        content:
          "Abid Famasya writes code, leads tech nerds, and builds things at the intersection of healthtech and NLP.",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://abidf.com/",
      },
    ],
  }),
  component: App,
});

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function App() {
  const posts = Route.useLoaderData();

  return (
    <div className="space-y-16">
      <section className="space-y-6">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
            Abid Famasya
          </h1>
          <p className="text-[15px] text-zinc-500">
            CTO at Trustmedis, NLP researcher, and indie builder
          </p>
        </div>

        <div className="space-y-4 text-[16px] leading-[1.75] text-zinc-700">
          <p>
            Hey, I'm Abid. I lead the tech nerds at{" "}
            <a
              href="https://trustmedis.com"
              className="inline-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Trustmedis
            </a>
            , where we build health information systems that somehow manage to serve millions of
            patients across Indonesia. My days bounce between clinical software, SaaS
            productization, and teaching machines to read Indonesian medical records.
          </p>
          <p>
            On the side, I tinker under{" "}
            <Link to="/automagic" className="inline-link">
              Automagic Systems
            </Link>
            , a lab for tools that try to make humans less busy.{" "}
            <Link to="/about" className="inline-link">
              More about me
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-baseline justify-between">
          <h2 className="section-label">Writings</h2>
          <Link
            to="/writings"
            className="text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-900"
          >
            All posts &rarr;
          </Link>
        </div>

        {posts.length === 0 ? (
          <p className="text-sm text-zinc-500">No posts yet.</p>
        ) : (
          <ul className="divide-y divide-zinc-200/80 border-y border-zinc-200/80">
            {posts.slice(0, 8).map((post: Post) => (
              <li key={post.slug}>
                <Link
                  to="/writings/$slug"
                  params={{ slug: post.slug }}
                  className="group flex flex-col gap-1 py-4 transition-colors sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <span className="text-[15px] font-medium text-zinc-900 transition-colors group-hover:text-zinc-600">
                    {post.title}
                  </span>
                  <time
                    dateTime={post.created_at}
                    className="shrink-0 text-sm tabular-nums text-zinc-500"
                  >
                    {formatDate(post.created_at)}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
