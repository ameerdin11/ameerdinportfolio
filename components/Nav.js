import { site } from "@/lib/site";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-20 border-b border-mist bg-frost/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="font-display text-lg font-bold">{site.name}</a>
        <ul className="hidden gap-1 text-sm font-medium md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded px-3 py-2 transition-colors hover:bg-mist">{l.label}</a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="bg-ink px-4 py-2 text-sm font-medium text-frost transition-colors hover:bg-forest">
          Contact
        </a>
      </nav>
    </header>
  );
}
