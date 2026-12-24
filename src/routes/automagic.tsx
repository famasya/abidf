import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/automagic")({
  head: () => ({
    meta: [
      {
        title: "Automagic Systems - Abid Famasya",
      },
      {
        name: "description",
        content:
          "Human-first automation for a post-boring world. We build tools that automate the mundane, while keeping people in control.",
      },
      {
        property: "og:title",
        content: "Automagic Systems - Abid Famasya",
      },
      {
        property: "og:description",
        content:
          "Human-first automation for a post-boring world. We build tools that automate the mundane, while keeping people in control.",
      },
      {
        property: "og:url",
        content: "https://abidf.com/automagic",
      },
      {
        name: "twitter:title",
        content: "Automagic Systems - Abid Famasya",
      },
      {
        name: "twitter:description",
        content:
          "Human-first automation for a post-boring world. We build tools that automate the mundane, while keeping people in control.",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://abidf.com/automagic",
      },
    ],
  }),
  component: RouteComponent,
});

const beliefs = [
  "Every system should have a brain.",
  "Humans should be the boss, not the AI.",
  "Good automation feels like magic.",
  "AI isn't the future, it's here late.",
];

function RouteComponent() {
  return (
    <div className="space-y-12">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
          Automagic Systems
        </h1>
        <p className="text-[16px] text-zinc-500">Human-first automation for a post-boring world.</p>
      </header>

      <section className="space-y-4 text-[16px] leading-[1.75] text-zinc-700">
        <p>
          Since the dawn of AI, one thing has become clear: humans should do less of the dull stuff
          and stay in charge.
        </p>
        <p>
          At Automagic Systems, we build tools that automate the mundane, while keeping people in
          control.
        </p>
        <p className="font-medium text-zinc-900">Because AI is here to serve, not to rule.</p>
      </section>

      <section className="space-y-5 border-t border-zinc-200/80 pt-10">
        <h2 className="section-label">Products</h2>
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-6 transition-colors hover:border-zinc-300">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-lg font-semibold tracking-tight text-zinc-900">Zenfin</h3>
            <span className="rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              Sunset
            </span>
          </div>
          <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-600">
            Turns WhatsApp chats into personal money tracking and insights. No spreadsheets, no
            dashboards, no stress. Just chat like a human, we'll handle the boring bits.
          </p>
          <p className="mt-4 text-sm">
            <Link
              to="/writings/$slug"
              params={{ slug: "what-building-zenfin-taught-me" }}
              className="inline-link font-medium"
            >
              Why it didn't work out &rarr;
            </Link>
          </p>
        </div>
      </section>

      <section className="space-y-5 border-t border-zinc-200/80 pt-10">
        <h2 className="section-label">Our beliefs</h2>
        <ol className="divide-y divide-zinc-200/80 border-y border-zinc-200/80">
          {beliefs.map((belief, idx) => (
            <li key={belief} className="flex items-baseline gap-4 py-3.5 text-[15px] text-zinc-800">
              <span className="w-5 shrink-0 font-mono text-xs tabular-nums text-zinc-400">
                0{idx + 1}
              </span>
              <span>{belief}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-3 border-t border-zinc-200/80 pt-10">
        <h2 className="section-label">Contact</h2>
        <p className="text-[15px] text-zinc-700">
          <a href="mailto:automagic@abidf.com" className="inline-link">
            automagic@abidf.com
          </a>
        </p>
      </section>
    </div>
  );
}
