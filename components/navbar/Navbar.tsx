"use client";

import {
  House,
  UserRound,
  CodeXml,
  FolderGit2,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import ThemeButton from "./ThemeButton";

const navItems = [
  { id: "home", label: "Home", icon: House },
  { id: "about", label: "About", icon: UserRound },
  { id: "skills", label: "Skills", icon: CodeXml },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "contact", label: "Contact", icon: Mail },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-50% 0px -50% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Links land with a section in the middle of the page when it fits
  useEffect(() => {
    const centerSections = () => {
      document
        .querySelectorAll<HTMLElement>("section[id]")
        .forEach((section) => {
          const extraSpace = window.innerHeight - section.offsetHeight;
          section.style.scrollMarginTop = `${Math.max(0, extraSpace / 2)}px`;
        });
    };

    centerSections();
    window.addEventListener("resize", centerSections);

    return () => window.removeEventListener("resize", centerSections);
  }, []);

  // Esc closes the mobile menu
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const MenuIcon = mobileMenuOpen ? X : Menu;

  return (
    <>
      {/* Desktop Section */}
      <aside className="hidden md:flex fixed left-0 top-0 z-50 h-full w-19 flex-col items-center border-r border-border bg-background py-6">
        <nav aria-label="Sections" className="my-auto flex flex-col gap-1.5">
          {navItems.map(({ id, label, icon: Icon }) => {
            const active = activeSection === id;

            return (
              <a
                key={id}
                href={`#${id}`}
                title={label}
                aria-label={label}
                aria-current={active ? "true" : undefined}
                className={`relative flex size-11 items-center justify-center rounded-xl transition-colors ${
                  active
                    ? "bg-accent/10 text-accent"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {/* Accent line on the left edge of the rail */}
                {active && (
                  <span className="absolute -left-4 h-5 w-0.5 rounded-full bg-accent" />
                )}
                <Icon size={20} strokeWidth={1.5} />
              </a>
            );
          })}
        </nav>

        <ThemeButton />
      </aside>

      {/* Mobile Section */}
      <div className="md:hidden fixed top-0 left-0 z-50 flex h-16 w-full items-center gap-2 border-b border-border bg-background/90 px-4 backdrop-blur-md">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
          className="flex size-11 cursor-pointer items-center justify-center rounded-xl text-foreground"
        >
          <MenuIcon size={24} strokeWidth={1.5} />
        </button>
        <ThemeButton />
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          mobileMenuOpen ? "" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Menu */}
      <nav
        aria-label="Mobile sections"
        className={`md:hidden fixed top-0 right-0 z-50 flex h-full w-64 flex-col gap-2 border-l border-border bg-surface px-6 pt-22 transition-all duration-300 motion-reduce:transition-none ${
          mobileMenuOpen ? "translate-x-0" : "invisible translate-x-full"
        }`}
      >
        {navItems.map(({ id, label, icon: Icon }) => {
          const active = activeSection === id;

          return (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setMobileMenuOpen(false)}
              aria-current={active ? "true" : undefined}
              className={`flex h-12 items-center gap-4 rounded-xl px-4 font-medium transition-colors ${
                active
                  ? "bg-accent/10 text-accent"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <Icon size={20} strokeWidth={1.5} />
              {label}
            </a>
          );
        })}
      </nav>
    </>
  );
}
