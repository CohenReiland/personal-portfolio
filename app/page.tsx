"use client";
import { MapPin, Mail, Github, Linkedin, Check } from "lucide-react";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import HeroWatch from "@/components/watch/HeroWatch";
import AboutRunStats from "@/components/about/AboutRunStats";
import SkillsSection from "@/components/skills/SkillsSection";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const EMAIL = "cohen200521@gmail.com";
  const [copied, setCopied] = useState(false);

  const handleEmailClick = () => {
    window.location.href = `mailto:${EMAIL}`;
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background transition-colors pt-16 md:pt-0 md:pl-24">
      <Navbar />

      {/* Main Section With Information */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center px-6 bg-background"
      >
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
          {/* Watch Half */}
          <div className="flex justify-center md:justify-end mb-4 md:mb-0">
            <HeroWatch imageSrc="/profile.jpg" />
          </div>
          {/* Personal Half */}
          <div className="text-center md:text-left">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              Cohen <span className="text-accent">Reiland</span>
            </h1>
            <p className="text-xl text-body mb-6 text-center md:text-left">
              Computer Science Sophomore @ NDSU | Software Engineer
            </p>
            <p className="text-lg text-muted mb-6 text-center md:text-left">
              Motivated computer science student with a strong interest in
              software engineering and artificial intelligence.
            </p>
            <div className="mt-6 flex items-center justify-center md:justify-start gap-2 text-muted">
              <MapPin size={18} className="text-muted" />
              <span>Alexandria, MN</span>
            </div>
          </div>
        </div>

        {!scrolled && (
          <div className="absolute bottom-10 text-4xl font-bold animate-bounce text-muted">
            ↓
          </div>
        )}
      </section>

      {/* About Section */}
      <section id="about" className="relative px-6 pt-24 pb-60 bg-background">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
            About Me
          </h2>

          <div className="mt-12 text-center">
            <p className="text-lg text-body max-w-3xl mx-auto">
              I&apos;m a Computer Science sophomore at NDSU with a passion for
              software engineering and AI. I enjoy building projects that
              challenge my problem-solving skills and continuously learning new
              technologies.
            </p>
            <AboutRunStats />
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <SkillsSection />

      {/* Projects Section */}
      <section
        id="projects"
        className="relative px-6 pt-24 pb-60 bg-background"
      >
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
            Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <div className="bg-surface p-6 rounded-lg overflow-hidden">
              <a
                href="https://github.com/CohenReiland/Fargo-Spa-Wellness-Application"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-accent hover:underline"
              >
                <img
                  src="/fargo-spa.png"
                  alt="Fargo Spa & Wellness Application Screenshot"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </a>

              <div className="p-5">
                <h3 className="text-xl font-semibold text-foreground">
                  Fargo Spa & Wellness Application
                </h3>
                <p className="text-sm text-body mt-1 mb-3">
                  Team-built web app enabling appointment booking and role-based
                  management.
                </p>
                <div className="flex gap-2 flex-wrap mb-4">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm">
                    ASP.NET Core
                  </span>
                  <span className="px-3 py-1 bg-indigo-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm">
                    Blazor
                  </span>
                  <span className="px-3 py-1 bg-teal-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm">
                    Azure DevOps
                  </span>
                </div>
              </div>
            </div>
            {/* Project 2 */}
            <div className="bg-surface p-6 rounded-lg overflow-hidden">
              <a
                href="https://github.com/CohenReiland/Online-Store-Management-System"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-accent hover:underline"
              >
                <img
                  src="/online-store.png"
                  alt="Online Store Management System Screenshot"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </a>

              <div className="p-5">
                <h3 className="text-xl font-semibold text-foreground">
                  Online Store Management System
                </h3>
                <p className="text-sm text-body mt-1 mb-3">
                  Database-driven system for inventory, orders, and business
                  reporting.
                </p>
                <div className="flex gap-2 flex-wrap mb-4">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm">
                    Java
                  </span>
                  <span className="px-3 py-1 bg-indigo-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm">
                    PostgreSQL
                  </span>
                  <span className="px-3 py-1 bg-teal-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm">
                    GitHub
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative px-6 pt-24 pb-60 bg-background">
        <div className="max-w-4xl mx-auto w-full text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12">
            Contact Me
          </h2>

          <p className="text-xl text-body mb-12 max-w-2xl mx-auto">
            I&apos;m always excited to learn, grow, and contribute. Whether you
            want to discuss a project, collaborate on something new, or just
            connect, feel free to reach out!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            {/* Email Button */}
            <button
              onClick={handleEmailClick}
              className="flex items-center gap-3 px-6 py-3 bg-surface text-foreground rounded-lg hover:bg-border transition-colors w-full sm:w-auto justify-center"
            >
              {copied ? <Check size={22} /> : <Mail size={22} />}
              <span>{copied ? "Email Copied" : "Email"}</span>
            </button>

            {/* GitHub Button */}
            <a
              href="https://github.com/CohenReiland"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 bg-surface text-foreground rounded-lg hover:bg-border transition-colors w-full sm:w-auto justify-center"
            >
              <Github size={22} />
              <span className="font-medium">GitHub</span>
            </a>

            {/* LinkedIn Button */}
            <a
              href="https://www.linkedin.com/in/cohen-reiland"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 bg-surface text-foreground rounded-lg hover:bg-border transition-colors w-full sm:w-auto justify-center"
            >
              <Linkedin size={22} />
              <span className="font-medium">LinkedIn</span>
            </a>
          </div>
        </div>
      </section>

      <div className="mt-16 text-muted">
        <p>
          © {new Date().getFullYear()} Cohen Reiland. Built with Next.js and
          Tailwind CSS.
        </p>
      </div>
    </div>
  );
}
