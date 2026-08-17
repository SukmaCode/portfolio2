const navLinks: { href: string; label: string }[] = [
  { href: "#home", label: "HOME" },
  { href: "#about", label: "ABOUT" },
  { href: "#projects", label: "PROJECT" },
  { href: "#contact", label: "CONTACT" },
];

export default function Navbar() {
  return (
    <header className="w-full fixed top-0 left-0 bg-button right-0 z-50 flex items-center justify-center">
      <nav
        aria-label="Navigation"
        className="w-1/2 py-4 rounded-full flex items-center justify-center"
      >
        <ul className="flex gap-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-foreground font-semibold tracking-wide"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
