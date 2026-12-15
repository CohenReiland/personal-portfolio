import { Github, Linkedin } from "lucide-react";
import EmailButton from "./EmailButton";

export default function ContactSection() {
  return (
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
          <EmailButton />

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
  );
}
