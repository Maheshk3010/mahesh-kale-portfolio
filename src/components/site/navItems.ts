import { experience } from "@/content";

export const navItems = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#how-i-work", label: "How I work" },
  ...(experience.length ? [{ href: "#experience", label: "Experience" }] : []),
  { href: "#skills", label: "Skills" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
] as const;
