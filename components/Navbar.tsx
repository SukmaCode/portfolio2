import MyImage from "@/public/images/myphoto-transparent.png";

const navLinks: { href: string; label: string }[] = [
  { href: "#home", label: "HOME" },
  { href: "#about", label: "ABOUT" },
  { href: "#projects", label: "PROJECT" },
  { href: "#contact", label: "CONTACT" },
];

export default function Navbar() {
  return (
    <header className="w-full hidden fixed top-0 left-0 bg-button right-0 z-50 md:flex items-center justify-center">
      <nav
        aria-label="Navigation"
        className="w-full py-4 rounded-full flex flex-row items-center justify-between px-12"
      >
        <a href="#home" className="flex items-center text-sm text-foreground font-semibold tracking-wide">
          <img src={MyImage.src} alt="Logo" width={40} height={40} className="rounded-full"/>
          <span className="ml-2">Galang</span>
        </a>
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
