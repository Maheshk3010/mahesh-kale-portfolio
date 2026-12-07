import { motion } from "motion/react";
import { BarChart3, Download, Github, Linkedin, Mail, Phone } from "lucide-react";
import { contact, hasResume, resume } from "@/content";
import { inView, revealUp } from "@/lib/motion";
import { Section } from "./Section";

export function Contact() {
  const links = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: Mail },
    contact.showPhone
      ? {
          label: "Phone",
          value: contact.phone,
          href: `tel:${contact.phone.replace(/\s/g, "")}`,
          icon: Phone,
        }
      : null,
    {
      label: "LinkedIn",
      value: "maheshkale3010",
      href: contact.linkedin,
      icon: Linkedin,
      external: true,
    },
    { label: "GitHub", value: "Maheshk3010", href: contact.github, icon: Github, external: true },
    {
      label: "Kaggle",
      value: "maheshskale",
      href: contact.kaggle,
      icon: BarChart3,
      external: true,
    },
  ].filter((l): l is NonNullable<typeof l> => Boolean(l));

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's talk"
      description="I am looking for Data Analyst, MIS and reporting roles. Email is the quickest way to reach me."
    >
      <motion.div
        variants={revealUp}
        initial="hidden"
        whileInView="visible"
        viewport={inView}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {links.map(({ label, value, href, icon: Icon, external }) => (
          <a
            key={label}
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="glass-card group flex min-h-24 flex-col justify-between p-5 transition-colors hover:border-primary"
          >
            <span className="flex items-center gap-2 label-mono text-muted-foreground group-hover:text-primary">
              <Icon className="h-4 w-4" aria-hidden="true" /> {label}
            </span>
            <span className="mt-3 break-all font-medium">{value}</span>
          </a>
        ))}
      </motion.div>
      <p className="mt-6 text-sm text-muted-foreground">
        {hasResume ? (
          <span className="flex flex-wrap gap-x-6">
            {resume.versions.map((v) => (
              <a
                key={v.url}
                href={v.url}
                download={v.filename}
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline"
              >
                <Download className="h-4 w-4" /> {v.label} (PDF)
              </a>
            ))}
          </span>
        ) : (
          "Resume available on request by email."
        )}
      </p>
    </Section>
  );
}
