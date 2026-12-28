import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useMemo, useState } from "react";
import { createEmptySnapshot, type StarredRepo } from "../utils/starred";
import { type StarredEnv, readStarredFromKV } from "../utils/starred-sync";

const PAGE_SIZE = 20;
const TOP_LANGUAGES_LIMIT = 8;

const loadStarredSnapshot = createServerFn({ method: "GET" }).handler(async () => {
  const { env } = await import("cloudflare:workers");
  return (await readStarredFromKV(env as unknown as StarredEnv)) ?? createEmptySnapshot();
});

export const Route = createFileRoute("/starred")({
  loader: () => loadStarredSnapshot(),
  head: () => ({
    meta: [
      {
        title: "Starred - Abid Famasya",
      },
      {
        name: "description",
        content: "Open source repositories Abid Famasya has starred on GitHub.",
      },
      {
        property: "og:title",
        content: "Starred - Abid Famasya",
      },
      {
        property: "og:description",
        content: "Open source repositories Abid Famasya has starred on GitHub.",
      },
      {
        property: "og:url",
        content: "https://abidf.com/starred",
      },
      {
        name: "twitter:title",
        content: "Starred - Abid Famasya",
      },
      {
        name: "twitter:description",
        content: "Open source repositories Abid Famasya has starred on GitHub.",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://abidf.com/starred",
      },
    ],
  }),
  component: StarredPage,
});

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatStars(count: number) {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(count >= 10000 ? 0 : 1)}k`;
  }
  return String(count);
}

function StarredPage() {
  const snapshot = Route.useLoaderData();
  const [query, setQuery] = useState("");
  const [selectedLang, setSelectedLang] = useState<string>("All");
  const [page, setPage] = useState(1);

  const topLanguages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of snapshot.repos) {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      }
    }
    return [...counts.entries()]
      .toSorted((a, b) => b[1] - a[1])
      .slice(0, TOP_LANGUAGES_LIMIT)
      .map(([lang]) => lang);
  }, [snapshot.repos]);

  const filteredRepos = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return snapshot.repos.filter((repo: StarredRepo) => {
      if (selectedLang !== "All" && repo.language !== selectedLang) {
        return false;
      }
      if (!normalized) {
        return true;
      }
      return (
        repo.fullName.toLowerCase().includes(normalized) ||
        (repo.description?.toLowerCase().includes(normalized) ?? false) ||
        repo.topics.some((topic) => topic.toLowerCase().includes(normalized))
      );
    });
  }, [snapshot.repos, query, selectedLang]);

  const totalPages = Math.max(1, Math.ceil(filteredRepos.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const visibleRepos = filteredRepos.slice(startIndex, startIndex + PAGE_SIZE);

  function handleQueryChange(value: string) {
    setQuery(value);
    setPage(1);
  }

  function handleLangChange(lang: string) {
    setSelectedLang(lang);
    setPage(1);
  }

  function handlePageChange(nextPage: number) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
          Starred
        </h1>
        <p className="text-[15px] text-zinc-500">
          Repositories I&apos;ve starred on{" "}
          <a
            href={`https://github.com/${snapshot.username}?tab=stars`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            GitHub
          </a>
          .
          {snapshot.updatedAt ? (
            <>
              {" "}
              Synced daily &mdash; last updated{" "}
              <time dateTime={snapshot.updatedAt} className="tabular-nums">
                {formatDate(snapshot.updatedAt)}
              </time>
              .
            </>
          ) : (
            " Synced daily."
          )}
        </p>
      </header>

      {snapshot.repos.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <input
              type="search"
              value={query}
              onChange={(event) => handleQueryChange(event.target.value)}
              placeholder="Filter by name, description, or topic..."
              aria-label="Filter starred repositories"
              className="w-full rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none sm:max-w-xs"
            />
            <span className="shrink-0 text-xs tabular-nums text-zinc-500">
              {filteredRepos.length} of {snapshot.repos.length} repos
            </span>
          </div>

          {topLanguages.length > 0 && (
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by language">
              {["All", ...topLanguages].map((lang) => {
                const active = selectedLang === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => handleLangChange(lang)}
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors ${
                      active
                        ? "border-zinc-900 bg-zinc-900 text-white"
                        : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300 hover:text-zinc-900"
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {visibleRepos.length === 0 ? (
        <p className="text-sm text-zinc-500">
          {snapshot.repos.length === 0
            ? "No starred repositories synced yet."
            : "No repositories match your filter."}
        </p>
      ) : (
        <div className="space-y-6">
          <ul className="divide-y divide-zinc-200/80 border-y border-zinc-200/80">
            {visibleRepos.map((repo) => (
              <li key={repo.fullName} className="py-5">
                <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <div className="min-w-0 space-y-1">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-words text-[15px] font-medium text-zinc-900 transition-colors hover:text-zinc-600"
                    >
                      {repo.fullName}
                    </a>
                    {repo.description && (
                      <p className="text-sm leading-relaxed text-zinc-500">{repo.description}</p>
                    )}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-xs text-zinc-500">
                      {repo.language && (
                        <span className="font-mono text-[11px] text-zinc-600">{repo.language}</span>
                      )}
                      <span className="tabular-nums" title={`${repo.stars} stars`}>
                        &#9733; {formatStars(repo.stars)}
                      </span>
                    </div>
                  </div>
                  <time
                    dateTime={repo.starredAt}
                    className="shrink-0 text-xs tabular-nums text-zinc-400"
                  >
                    {formatDate(repo.starredAt)}
                  </time>
                </div>
              </li>
            ))}
          </ul>

          {totalPages > 1 && (
            <nav
              aria-label="Pagination"
              className="flex items-center justify-between gap-4 pt-2 text-sm"
            >
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className="rounded-md border border-zinc-200 bg-white px-3.5 py-1.5 font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-zinc-200 disabled:hover:bg-white disabled:hover:text-zinc-700"
              >
                &larr; Previous
              </button>
              <span className="text-xs tabular-nums text-zinc-500">
                Page {currentPage} of {totalPages}
              </span>
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                className="rounded-md border border-zinc-200 bg-white px-3.5 py-1.5 font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-zinc-200 disabled:hover:bg-white disabled:hover:text-zinc-700"
              >
                Next &rarr;
              </button>
            </nav>
          )}
        </div>
      )}
    </div>
  );
}
