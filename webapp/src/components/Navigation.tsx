import Link from "next/link";

const navLinks = [
  { href: "#builder", label: "Create a Story" },
  { href: "#features", label: "Why Free?" },
  { href: "#faq", label: "FAQ" },
];

export function Navigation() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/70 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-white"
        >
          StorySpark
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-slate-200 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-white hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#builder"
          className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          Build a Story
        </a>
      </div>
    </header>
  );
}
