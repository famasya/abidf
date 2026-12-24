import { Link } from "@tanstack/react-router";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/automagic", label: "Automagic" },
  { to: "/writings", label: "Writings" },
];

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
            className="text-sm transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
