"use client";

import {
  House,
  UserRound,
  CodeXml,
  FolderGit2,
  Mail,
  SunMedium,
  MoonStar,
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useState, useEffect } from "react";

const navItems = [
  { id: "home", label: "Home", icon: House },
  { id: "about", label: "About", icon: UserRound },
  { id: "skills", label: "Skills", icon: CodeXml },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "contact", label: "Contact", icon: Mail },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  return (
    <>
      {/* Desktop Section */}
      <aside className="hidden md:flex fixed left-0 top-0 z-50 h-full w-19 flex-col items-center border-r border-border bg-background py-6 transition-colors">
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

        <button
          onClick={toggleTheme}
          className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-border"
          title={
            theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
          }
        >
          {theme === "dark" ? (
            <SunMedium size={18} strokeWidth={1.5} />
          ) : (
            <MoonStar size={18} strokeWidth={1.5} />
          )}
        </button>
      </aside>

      {/* Mobile Section */}
      <div
        className={`md:hidden fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-stone-100/90 dark:bg-zinc-900/90 backdrop-blur-md shadow-lg"
            : "bg-stone-100/50 dark:bg-zinc-900/50 backdrop-blur-sm"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            {/* Hambergur Menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-900 dark:text-white"
              aria-label="Toggle menu"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span
                  className={`block h-0.5 w-full bg-current transform transition-transform ${
                    mobileMenuOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                ></span>
                <span
                  className={`block h-0.5 w-full bg-current transition-opacity ${
                    mobileMenuOpen ? "opacity-0" : ""
                  }`}
                ></span>
                <span
                  className={`block h-0.5 w-full bg-current transform transition-transform ${
                    mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
                ></span>
              </div>
            </button>
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              <span className="text-lg">
                {theme === "dark" ? (
                  <SunMedium size={18} />
                ) : (
                  <MoonStar
                    size={18}
                    className="text-gray-500 dark:text-gray-400"
                  />
                )}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-0 right-0 h-full w-64 bg-stone-100 dark:bg-zinc-900 shadow-2xl z-50 transform transition-transform duration-300 ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 flex flex-col gap-6 mt-16">
          {navItems.map(({ id, label, icon: Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-4 py-3 px-4 rounded-lg transition-colors ${
                activeSection === id
                  ? "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              <Icon size={22} />
              <span className="text-lg font-medium">{label}</span>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
