import { createFileRoute } from "@tanstack/react-router";
import { env } from "cloudflare:workers";
import { createEmptySnapshot } from "../../utils/starred";
import { type StarredEnv, readStarredFromKV } from "../../utils/starred-sync";

export const Route = createFileRoute("/api/starred")({
  server: {
    handlers: {
      GET: async () => {
        const snapshot =
          (await readStarredFromKV(env as unknown as StarredEnv)) ?? createEmptySnapshot();

        return Response.json(snapshot, {
          headers: {
            "Cache-Control": "public, max-age=300, s-maxage=3600",
          },
        });
      },
    },
  },
});
