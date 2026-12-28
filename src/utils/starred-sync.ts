import { GITHUB_USERNAME, STARRED_KV_KEY, type StarredRepo, type StarredSnapshot } from "./starred";

export interface KVNamespaceLike {
  get<T = unknown>(key: string, type: "json"): Promise<T | null>;
  put(key: string, value: string): Promise<void>;
}

export interface StarredEnv {
  STARRED_KV?: KVNamespaceLike;
  GITHUB_TOKEN?: string;
}

interface GitHubStarredItem {
  starred_at: string;
  repo: {
    full_name: string;
    html_url: string;
    description: string | null;
    language: string | null;
    stargazers_count: number;
    topics?: string[];
  };
}

const PER_PAGE = 100;
const MAX_BACKFILL_PAGES = 20;

function mapItem(item: GitHubStarredItem): StarredRepo {
  return {
    fullName: item.repo.full_name,
    url: item.repo.html_url,
    description: item.repo.description,
    language: item.repo.language,
    stars: item.repo.stargazers_count,
    topics: (item.repo.topics ?? []).slice(0, 5),
    starredAt: item.starred_at,
  };
}

async function fetchStarredPage(
  username: string,
  page: number,
  token?: string,
): Promise<GitHubStarredItem[]> {
  const url = new URL(`https://api.github.com/users/${username}/starred`);
  url.searchParams.set("per_page", String(PER_PAGE));
  url.searchParams.set("page", String(page));
  url.searchParams.set("sort", "created");
  url.searchParams.set("direction", "desc");

  const headers: Record<string, string> = {
    Accept: "application/vnd.github.star+json",
    "User-Agent": "abidf.com-starred-sync",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(url, { headers });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`GitHub API error (${res.status}) on page ${page}: ${body}`);
  }

  return (await res.json()) as GitHubStarredItem[];
}

export async function readStarredFromKV(env: StarredEnv): Promise<StarredSnapshot | null> {
  if (!env.STARRED_KV) {
    return null;
  }
  return await env.STARRED_KV.get<StarredSnapshot>(STARRED_KV_KEY, "json");
}

/**
 * Syncs GitHub starred repos into Cloudflare KV.
 * - Initial run (empty KV): backfills all pages until exhausted.
 * - Daily run (KV populated): fetches page 1 only (1 request/day) and merges
 *   new stars with existing entries. Only paginates further if every repo on
 *   page 1 is brand new (e.g. >=100 repos starred in one day).
 */
export async function syncStarredToKV(
  env: StarredEnv,
  options?: { full?: boolean; username?: string },
): Promise<{ total: number; requests: number; mode: "full" | "incremental" }> {
  if (!env.STARRED_KV) {
    throw new Error("STARRED_KV binding is not configured.");
  }

  const username = options?.username ?? GITHUB_USERNAME;
  const existing = options?.full ? null : await readStarredFromKV(env);
  const existingByName = new Map<string, StarredRepo>(
    (existing?.repos ?? []).map((repo) => [repo.fullName, repo]),
  );

  const isIncremental = existingByName.size > 0;
  let requests = 0;

  for (let page = 1; page <= MAX_BACKFILL_PAGES; page += 1) {
    const items = await fetchStarredPage(username, page, env.GITHUB_TOKEN);
    requests += 1;

    if (items.length === 0) {
      break;
    }

    let sawExisting = false;
    for (const item of items) {
      const mapped = mapItem(item);
      if (existingByName.has(mapped.fullName)) {
        sawExisting = true;
      }
      existingByName.set(mapped.fullName, mapped);
    }

    if (items.length < PER_PAGE) {
      break;
    }

    if (isIncremental && sawExisting) {
      break;
    }
  }

  const repos = [...existingByName.values()].toSorted(
    (a, b) => Date.parse(b.starredAt) - Date.parse(a.starredAt),
  );

  const snapshot: StarredSnapshot = {
    username,
    updatedAt: new Date().toISOString(),
    repos,
  };

  await env.STARRED_KV.put(STARRED_KV_KEY, JSON.stringify(snapshot));

  return {
    total: repos.length,
    requests,
    mode: isIncremental ? "incremental" : "full",
  };
}
