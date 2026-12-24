import type { QueryClient } from "@tanstack/react-query";
import { HeadContent, Scripts, createRootRouteWithContext } from "@tanstack/react-router";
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
            ],
          },
        }),
      },
    ],
  }),
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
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
