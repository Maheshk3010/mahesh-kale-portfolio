// Single source of truth for all portfolio content.
// Edit the JSON files in this folder; components only read from here.
// Items with `verified: false` / `visible: false` are kept in the JSON but never rendered.
import profileJson from "./profile.json";
import contactJson from "./contact.json";
import resumeJson from "./resume.json";
import educationJson from "./education.json";
import experienceJson from "./experience.json";
import certificationsJson from "./certifications.json";
import projectsJson from "./projects.json";
export { skillGroups } from "./skills";

export type ProjectStatus = "completed" | "in-progress" | "planned";
/** What has been checked: re-run end to end, checked from saved notebook outputs, or files not yet published. */
export type EvidenceStatus = "verified-run" | "verified-notebook" | "pending-upload";

export interface Project {
  slug: string;
  title: string;
  tier: "main" | "supporting";
  status: ProjectStatus;
  evidenceStatus: EvidenceStatus;
  /** Public notebook (e.g. Kaggle) when the work also lives there. */
  notebook?: string;
  visible: boolean;
  category: string;
  summary: string;
  problem: string;
  objective: string;
  dataset: string;
  datasetSource: string;
  tools: string[];
  implementation: string[];
  findings: string[];
  results: string[];
  limitations: string[];
  github: string;
  evidence: {
    /** Real screenshots only, e.g. { src: "/projects/sales/overview.webp", alt: "...", caption: "..." } */
    screenshots: { src: string; alt: string; caption?: string }[];
    sqlSample: string;
    validationNotes: string;
  };
  pending: Partial<Record<string, string>>;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  type: string;
  period: string;
  location: string;
  responsibilities: string[];
  tools: string[];
  verified: boolean;
  pendingNote?: string;
}

export interface EducationEntry {
  kind: "degree" | "training-program";
  title: string;
  institution: string;
  period: string;
  grade: string;
  verified: boolean;
  pendingNote?: string;
}

export type CredentialKind =
  | "professional-certification"
  | "course-certificate"
  | "training-program"
  | "job-simulation";

export interface Credential {
  name: string;
  issuer: string;
  kind: CredentialKind;
  year: string;
  verifyUrl: string;
  credentialId: string;
  verified: boolean;
  pendingNote?: string;
}

export const SITE_URL = "https://mahesh-kale-portfolio.vercel.app";

export const profile = profileJson;
export const contact = contactJson;
export interface ResumeVersion {
  label: string;
  url: string;
  filename: string;
}
export const resume = resumeJson as {
  url: string;
  filename: string;
  updated: string;
  versions: ResumeVersion[];
};
export const hasResume = resume.url.trim().length > 0;

const allProjects = projectsJson.projects as unknown as Project[];
export const projects = allProjects.filter((p) => p.visible);
export const mainProjects = projects.filter((p) => p.tier === "main");
export const supportingProjects = projects.filter((p) => p.tier === "supporting");

export const experience = (experienceJson.experience as unknown as ExperienceEntry[]).filter(
  (e) => e.verified,
);
export const education = (educationJson.education as unknown as EducationEntry[]).filter(
  (e) => e.verified,
);
export const credentials = (certificationsJson.certifications as unknown as Credential[]).filter(
  (c) => c.verified,
);

export const statusLabel: Record<ProjectStatus, string> = {
  completed: "Completed",
  "in-progress": "In progress",
  planned: "Planned",
};

export const credentialKindLabel: Record<CredentialKind, string> = {
  "professional-certification": "Professional certification",
  "course-certificate": "Course certificate",
  "training-program": "Training program",
  "job-simulation": "Job simulation",
};

export const site = {
  url: SITE_URL,
  title: "Mahesh Kale — Data Analyst & MIS Reporting Portfolio",
  description:
    "Mahesh Kale is a Pune-based Data Analyst focused on SQL, Advanced Excel, Power BI and Python for data cleaning, validation, reconciliation and MIS reporting.",
  image: `${SITE_URL}/images/og-mahesh-kale.jpg`,
};
