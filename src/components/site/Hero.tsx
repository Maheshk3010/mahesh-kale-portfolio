import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact, hasResume, mainProjects, profile, resume, statusLabel } from "@/content";
import { heroEnter } from "@/lib/motion";

export function Hero() {
  const reduced = useReducedMotion();
  const d = (n: number) => (reduced ? 0 : n);
  const completed = mainProjects.filter((p) => p.status === "completed").length;
  const inProgress = mainProjects.filter((p) => p.status === "in-progress").length;

  return (
    <section id="top" className="relative overflow-hidden border-b border-border pt-16">
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="control-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-[1.2fr_.8fr] lg:items-center lg:py-24">
        <div className="min-w-0">
          <motion.p
            variants={heroEnter(0)}
            initial="hidden"
            animate="visible"
            className="label-mono text-primary"
          >
            {profile.headline}
          </motion.p>
          <motion.h1
            variants={heroEnter(d(0.04))}
            initial="hidden"
            animate="visible"
            className="mt-4 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {profile.displayName}
          </motion.h1>
          <motion.p
            variants={heroEnter(d(0.08))}
            initial="hidden"
            animate="visible"
            className="mt-6 max-w-2xl text-lg leading-8 text-foreground/90 sm:text-xl"
          >
            {profile.summary}
          </motion.p>
          <motion.ul
            variants={heroEnter(d(0.12))}
            initial="hidden"
            animate="visible"
            className="mt-6 flex flex-wrap gap-2"
            aria-label="Core tools"
          >
            {profile.coreTools.map((tool) => (
              <li key={tool} className="tag">
                {tool}
              </li>
            ))}
          </motion.ul>
          <motion.div
            variants={heroEnter(d(0.16))}
            initial="hidden"
            animate="visible"
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button asChild size="lg">
              <a href="#projects">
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
          </motion.div>
          <motion.p
            variants={heroEnter(d(0.2))}
            initial="hidden"
            animate="visible"
            className="mt-6 flex items-center gap-2 text-sm text-muted-foreground"
          >
            <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
            {profile.location} · {profile.availability}
          </motion.p>
        </div>

        <motion.aside
          variants={heroEnter(d(0.14))}
          initial="hidden"
          animate="visible"
          className="glass-card min-w-0 p-5 sm:p-6"
          aria-label="Profile summary"
        >
          <p className="label-mono text-muted-foreground">Target roles</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {profile.targetRoles.map((role) => (
              <li key={role} className="flex items-start gap-2 text-sm text-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-primary" aria-hidden="true" />
                {role}
              </li>
            ))}
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-px border border-border bg-border">
            <div className="bg-background p-4">
              <p className="label-mono text-muted-foreground">Main projects</p>
              <p className="mt-2 text-sm">
                <span className="font-display text-2xl font-bold text-foreground">{completed}</span>{" "}
                {statusLabel.completed.toLowerCase()}
              </p>
            </div>
            <div className="bg-background p-4">
              <p className="label-mono text-muted-foreground">Active work</p>
              <p className="mt-2 text-sm">
                <span className="font-display text-2xl font-bold text-foreground">
                  {inProgress}
                </span>{" "}
                {statusLabel["in-progress"].toLowerCase()}
              </p>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
