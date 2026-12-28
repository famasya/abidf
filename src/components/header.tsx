import { Link } from "@tanstack/react-router";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/automagic", label: "Automagic" },
  { to: "/writings", label: "Writings" },
  { to: "/starred", label: "Starred", icon: "star" as const },
];

function StarIcon({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill={active ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={active ? "1" : "1.5"}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`h-3.5 w-3.5 shrink-0 transition-colors ${active ? "text-amber-400" : ""}`}
    >
      <path d="M8 1.75l1.93 3.91 4.32.63-3.12 3.04.74 4.3L8 11.6l-3.87 2.03.74-4.3-3.12-3.04 4.32-.63L8 1.75z" />
    </svg>
  );
}

export default function Header() {
  return (
    <header className="flex flex-col gap-4 border-b border-zinc-200/80 py-6 sm:flex-row sm:items-center sm:justify-between">
      <Link
        to="/"
        className="text-[15px] font-semibold tracking-tight text-zinc-900 transition-colors hover:text-zinc-600"
      >
        Abid Famasya
      </Link>
      <nav aria-label="Primary" className="flex flex-wrap items-center gap-6">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            activeOptions={{ exact: link.to === "/" }}
            activeProps={{
              className: "text-zinc-900 font-medium",
            }}
            inactiveProps={{
              className: "text-zinc-500 hover:text-zinc-900",
            }}
            className="inline-flex items-center gap-1.5 text-sm transition-colors"
          >
            {({ isActive }) => (
              <>
                {link.icon === "star" && <StarIcon active={isActive} />}
                <span>{link.label}</span>
              </>
            )}
          </Link>
        ))}
      </nav>
    </header>
  );
}
