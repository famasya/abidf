const socialLinks = [
  { href: "https://github.com/famasya", label: "GitHub" },
  { href: "https://linkedin.com/in/abid-famasya", label: "LinkedIn" },
  { href: "https://twitter.com/famasya", label: "Twitter" },
  { href: "https://scholar.google.com/citations?user=JGNxsqcAAAAJ&hl=en", label: "Scholar" },
  { href: "mailto:contact@abidf.com", label: "Email" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="flex flex-col gap-4 border-t border-zinc-200/80 py-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
      <p>&copy; {year} Abid Famasya</p>
      <div className="flex flex-wrap items-center gap-5">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="transition-colors hover:text-zinc-900"
          >
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
