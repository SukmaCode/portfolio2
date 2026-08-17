"use client";

import { useEffect, useState } from "react";

const tabLinks: { href: string; label: string }[] = [
  { href: "#home", label: "HOME" },
  { href: "#about", label: "ABOUT" },
  { href: "#projects", label: "PROJECT" },
  { href: "#contact", label: "CONTACT" },
];

export default function TabBar() {
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const sections = tabLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-end justify-center pb-5">
      <nav
        aria-label="Tab bar navigation"
        className="bg-button rounded-full px-4 py-2 flex items-center justify-center"
      >
        <ul className="flex gap-1">
          {tabLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`text-xs font-semibold tracking-wide rounded-full px-3 py-1.5 ${
                    isActive
                      ? "bg-foreground text-button"
                      : "text-foreground"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}