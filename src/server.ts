import handler from "@tanstack/react-start/server-entry";
import { type StarredEnv, syncStarredToKV } from "./utils/starred-sync";

interface ExecutionContextLike {
  waitUntil(promise: Promise<unknown>): void;
}

export default {
  fetch: handler.fetch,
  async scheduled(_controller: unknown, env: StarredEnv, ctx: ExecutionContextLike) {
    ctx.waitUntil(
      syncStarredToKV(env).then((result) => {
        console.log(
          `[starred-sync] ${result.mode} sync complete: ${result.total} repos (${result.requests} req)`,
        );
      }),
    );
  },
};
