import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact, hasResume, profile, resume } from "@/content";
import { HeroProof } from "./HeroProof";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border pt-16">
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="control-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-[1.2fr_.8fr] lg:items-center lg:py-24">
        <div className="min-w-0">
          <p style={{ animationDelay: "0.00s" }} className="hero-rise label-mono text-primary">
            {profile.headline}
          </p>
          <h1
            style={{ animationDelay: "0.04s" }}
            className="hero-rise mt-4 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {profile.displayName}
          </h1>
          <p
            style={{ animationDelay: "0.08s" }}
            className="hero-rise mt-6 max-w-2xl font-display text-2xl font-semibold leading-snug text-foreground sm:text-3xl"
          >
            {profile.valueLine}
          </p>
          <p
            style={{ animationDelay: "0.10s" }}
            className="hero-rise mt-4 max-w-2xl text-lg leading-8 text-muted-foreground"
          >
            {profile.shortSummary}
          </p>
          <ul
            style={{ animationDelay: "0.12s" }}
            className="hero-rise mt-6 flex flex-wrap gap-2"
            aria-label="Core tools"
          >
            {profile.coreTools.map((tool) => (
              <li key={tool} className="tag">
                {tool}
              </li>
            ))}
          </ul>
          <div
            style={{ animationDelay: "0.16s" }}
            className="hero-rise mt-8 flex flex-wrap items-center gap-3"
          >
            <Button asChild size="lg">
              <a href="/#projects">
                View projects <ArrowDown />
              </a>
            </Button>
            {hasResume ? (
              <Button asChild variant="outline" size="lg">
                <a href={resume.url} download={resume.filename}>
                  <Download /> Download resume
                </a>
              </Button>
            ) : (
              <Button asChild variant="outline" size="lg">
                <a href={`mailto:${contact.email}`}>
                  <Mail /> Email me
                </a>
              </Button>
            )}
            <Button asChild variant="ghost" size="icon" className="min-h-11 min-w-11">
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
              >
                <Github />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon" className="min-h-11 min-w-11">
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
              >
                <Linkedin />
              </a>
            </Button>
          </div>
          <p
            style={{ animationDelay: "0.20s" }}
            className="hero-rise mt-6 flex items-center gap-2 text-sm text-muted-foreground"
          >
            <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
            {profile.location} · {profile.availability}
          </p>
          <p
            style={{ animationDelay: "0.22s" }}
            className="hero-rise mt-2 text-sm text-muted-foreground"
          >
            Looking for: {profile.targetRoles.slice(0, 4).join(" · ")}
          </p>
        </div>

        <aside
          style={{ animationDelay: "0.14s" }}
          className="hero-rise glass-card min-w-0 p-5 sm:p-6"
          aria-label="Evidence from the projects"
        >
          <HeroProof />
        </aside>
      </div>
    </section>
  );
}
