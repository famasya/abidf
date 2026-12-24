import type { QueryClient } from "@tanstack/react-query";
import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
  useMatches,
} from "@tanstack/react-router";
import Footer from "../components/footer";
import Header from "../components/header";
import appCss from "../styles.css?url";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Abid Famasya",
      },
      {
        name: "description",
        content: "Abid Famasya Personal Site",
      },
      {
        property: "og:site_name",
        content: "Abid Famasya",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:url",
        content: "https://abidf.com",
      },
      {
        name: "twitter:card",
        content: "summary",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "Abid Famasya RSS Feed",
        href: "https://abidf.com/rss.xml",
      },
      {
        rel: "alternate",
        type: "text/markdown",
        title: "LLMs.txt",
        href: "https://abidf.com/llms.txt",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Abid Famasya",
          url: "https://abidf.com",
          description: "Abid Famasya Personal Site",
          publisher: {
            "@type": "Person",
            name: "Abid Famasya",
            url: "https://abidf.com",
            sameAs: [
              "https://twitter.com/famasya",
              "https://linkedin.com/in/abid-famasya",
              "https://github.com/famasya",
              "https://scholar.google.com/citations?user=JGNxsqcAAAAJ&hl=en",
              "https://huggingface.co/abid",
              "https://labs.nggalek.co",
            ],
          },
        }),
      },
    ],
  }),
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  const matches = useMatches();
  const activeLang = matches.reduce<string>((lang, match) => {
    const data = match.loaderData;
    if (
      data &&
      typeof data === "object" &&
      "lang" in data &&
      (data.lang === "id" || data.lang === "en")
    ) {
      return data.lang;
    }
    return lang;
  }, "en");

  return (
    <html lang={activeLang}>
      <head>
        <HeadContent />
      </head>
      <body className="bg-white text-zinc-900 antialiased">
        <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-6 sm:px-8">
          <Header />
          <main className="flex-1 py-10 sm:py-14">{children}</main>
          <Footer />
        </div>
        <Scripts />
      </body>
    </html>
  );
}
