import { Download, Github, Linkedin } from "lucide-react";
import EmailButton from "./EmailButton";

const linkStyle =
  "flex h-12 items-center justify-center gap-2.5 rounded-xl border border-border bg-surface px-5.5 text-[15px] font-medium text-foreground transition-colors hover:bg-border";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-background">
      <div className="mx-auto flex max-w-280 flex-col items-center gap-6 px-6 py-24 text-center md:px-12 md:pt-30 xl:px-16">
        <h2 className="text-[40px] font-semibold leading-[1.1] tracking-tight text-foreground">
          Contact Me
        </h2>
        <p className="max-w-150 text-[17px] leading-[1.7] text-balance text-body">
          Whether you want to talk about a project, collaborate on something
          new, or just connect, feel free to reach out.
        </p>

        <div className="flex w-full flex-col gap-3 pt-4 sm:flex-row sm:justify-center">
          <EmailButton />
          <a
            href="https://github.com/CohenReiland"
            target="_blank"
            rel="noopener noreferrer"
            className={linkStyle}
          >
            <Github size={18} strokeWidth={1.5} aria-hidden="true" />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/cohen-reiland"
            target="_blank"
            rel="noopener noreferrer"
            className={linkStyle}
          >
            <Linkedin size={18} strokeWidth={1.5} aria-hidden="true" />
            LinkedIn
          </a>
          <a
            href="/resume.pdf"
            download="Cohen-Reiland-Resume.pdf"
            className={linkStyle}
          >
            <Download size={18} strokeWidth={1.5} aria-hidden="true" />
            Resume
          </a>
        </div>
      </div>
    </section>
  );
}
