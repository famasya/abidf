import { createFileRoute } from "@tanstack/react-router";
import { getSortedPosts } from "../utils/writings";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export const Route = createFileRoute("/rss.xml")({
  server: {
    handlers: {
      GET: async () => {
        const posts = getSortedPosts();
        const items = posts
          .map((post) => {
            const url = `https://abidf.com/writings/${post.slug}`;
            const pubDate = new Date(post.created_at).toUTCString();
            const description = escapeXml(post.description ?? "");
            return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${description}</description>
    </item>`;
          })
          .join("\n");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Abid Famasya</title>
    <link>https://abidf.com</link>
    <description>Writings by Abid Famasya on healthtech, NLP research, and indie building.</description>
    <language>en</language>
    <atom:link href="https://abidf.com/rss.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`;

        return new Response(xml, {
          headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
          },
        });
      },
    },
  },
});
