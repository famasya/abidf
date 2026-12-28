export interface StarredRepo {
  fullName: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  topics: string[];
  starredAt: string;
}

export interface StarredSnapshot {
  username: string;
  updatedAt: string;
  repos: StarredRepo[];
}

export const GITHUB_USERNAME = "famasya";
export const STARRED_KV_KEY = `starred:${GITHUB_USERNAME}`;

export function createEmptySnapshot(username = GITHUB_USERNAME): StarredSnapshot {
  return {
    username,
    updatedAt: "",
    repos: [],
  };
}
