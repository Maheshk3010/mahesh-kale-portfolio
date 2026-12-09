// Mahi, the portfolio guide: answers visitor questions from the site's own content files.
// Keyword matching only. No outside AI service, no network calls, nothing stored or tracked.
// Every answer is built from src/content, so it can never say more than the site already says.
import kpisJson from "@/content/kpis.json";
import {
  contact,
  credentials,
  education,
  experience,
  hasResume,
  skillGroups,
  mainProjects,
  projects,
  profile,
  resume,
} from "@/content";

export interface MahiLink {
  label: string;
  href: string;
}
export interface MahiAnswer {
  text: string;
  links?: MahiLink[];
  suggestions?: string[];
  /** Show the "write to Mahesh" form under this answer. */
  compose?: boolean;
}

interface Kpi {
  name: string;
  definition: string;
  note?: string;
}
const kpis: Kpi[] = (kpisJson as { kpis: Kpi[] }).kpis;
// "DPD (days past due)" can be asked as "dpd" or "days past due"
const kpiNames = (k: Kpi) =>
  [k.name, ...k.name.split(/[()]/)].map((t) => t.replace(/[%\s]+$/, "").trim()).filter(Boolean);

export const starterQuestions = [
  "Show all projects",
  "What are his skills?",
  "Certificates",
  "Email Mahesh",
];

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9+%\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const has = (q: string, words: string[]) => words.some((w) => new RegExp(`(^|\\s)${w}`).test(q));

// Words that point at each project, beyond its title.
const projectKeys: Record<string, string[]> = {
  "loan-portfolio-collections-mis": [
    "loan",
    "collection",
    "npa",
    "gnpa",
    "dpd",
    "bfsi",
    "nbfc",
    "bank",
    "lms",
  ],
  "sales-performance-intelligence": [
    "sales",
    "e-commerce",
    "ecommerce",
    "olist",
    "delivery",
    "review",
    "retail",
  ],
  "customer-churn-analysis": [
    "churn",
    "telecom",
    "auc",
    "model",
    "machine learning",
    "ml",
    "prediction",
  ],
  "customer-retention-cohort": ["retention", "cohort", "repeat"],
  "mis-reporting-automation": [
    "mis automation",
    "automation",
    "operations",
    "reconciliation",
    "sla",
    "exception",
  ],
};

function projectAnswer(slug: string): MahiAnswer | null {
  const p = mainProjects.find((x) => x.slug === slug);
  if (!p) return null;
  return {
    text: `${p.title}: ${p.summary}\n\nKey finding: ${p.findings[0]}\n\nTools: ${p.tools.join(", ")}.`,
    links: [
      { label: "Read the case study", href: `/projects/${p.slug}` },
      { label: "Code on GitHub", href: p.github },
    ],
    suggestions: ["What are the limitations?", "Show me another project"],
  };
}

// Common ways of asking for a term that the KPI names don't cover word for word.
const kpiAliases: Record<string, string[]> = {
  "collection efficiency": ["Current-bucket CE", "Billing CE", "Total CE"],
  ce: ["Current-bucket CE", "Billing CE", "Total CE"],
  auc: ["ROC AUC"],
  npa: ["GNPA %"],
  "bounce rate": ["NACH bounce rate"],
  sla: ["SLA status"],
  tat: ["TAT (hours)"],
  rfm: ["RFM scores"],
  vintage: ["Vintage 30+ at MOB k"],
  lift: ["Lift and capture"],
};

const wordIn = (q: string, t: string) =>
  new RegExp(`(^|\\s)${t.replace(/[+%]/g, "\\$&")}(\\s|$)`).test(q);

function kpiAnswer(q: string): MahiAnswer | null {
  let hits = kpis.filter((k) => kpiNames(k).some((t) => norm(t).length > 1 && wordIn(q, norm(t))));
  if (!hits.length) {
    const alias = Object.keys(kpiAliases).find((a) => wordIn(q, a));
    if (alias) hits = kpis.filter((k) => kpiAliases[alias].includes(k.name));
  }
  if (!hits.length) return null;
  return {
    text: hits
      .slice(0, 3)
      .map((k) => `${k.name}: ${k.definition}${k.note ? ` ${k.note}` : ""}`)
      .join("\n\n"),
    links: [{ label: "All KPI definitions", href: "/kpis" }],
  };
}

const contactLinks: MahiLink[] = [
  { label: "Email", href: `mailto:${contact.email}` },
  { label: "LinkedIn", href: contact.linkedin },
  { label: "GitHub", href: contact.github },
];

let lastProject: string | null = null;

export function answer(raw: string): MahiAnswer {
  const q = norm(raw);
  if (!q) return { text: "Ask me about Mahesh's projects, skills, education or how to reach him." };

  if (has(q, ["hi", "hello", "hey", "namaste"]) && q.split(" ").length <= 3)
    return {
      text: `Hi! I'm Mahi. I can tell you about ${profile.displayName}'s work using only what is on this site.`,
      suggestions: starterQuestions,
    };

  if (has(q, ["who are you", "are you ai", "are you a bot", "chatgpt", "mahi"]))
    return {
      text: "I'm a simple guide built into this site. I match keywords in your question to the site's own content. I don't use an AI service, and I don't save what you type.",
    };

  if (has(q, ["phone", "mobile", "call", "whatsapp", "number"]))
    return {
      text: `The phone number isn't published here. Email is the quickest way: ${contact.email}.`,
      links: contactLinks,
    };

  if (
    has(q, [
      "contact",
      "email",
      "mail",
      "message",
      "write",
      "reach",
      "hire",
      "interview",
      "linkedin",
      "connect",
      "send",
    ])
  )
    return {
      text: `Write your message below and it opens in your own email app, addressed to ${contact.email}. You can also reach him on LinkedIn.`,
      links: contactLinks.slice(1),
      compose: true,
    };

  if (has(q, ["resume", "cv"]))
    return hasResume
      ? {
          text: "There are two versions: one for Data Analyst roles and one for MIS Analyst / MIS Executive roles.",
          links: resume.versions.map((v) => ({ label: v.label, href: v.url })),
        }
      : {
          text: "The resume isn't uploaded to the site yet. You can ask for it by email.",
          links: [contactLinks[0]],
        };

  if (
    has(q, ["currently", "working on", "doing now", "gap", "recent", "after internship", "since"])
  )
    return {
      text: `After the ExcelR internship ended in February 2026 he did two short virtual internships, Business Analytics at Sysslan IT Solutions (May–Jun 2026) and Python Development at Codveda Technologies (Jul–Aug 2026), and built portfolio work on his own: two Kaggle analyses (Aug 2026), a Power BI retail dashboard and five end-to-end SQL, Python and Excel projects (Dec 2026). Currently: ${profile.currently}`,
      links: [{ label: "Experience", href: "/#experience" }],
      suggestions: ["Show all projects", "Email Mahesh"],
    };

  if (
    has(q, [
      "available",
      "availability",
      "notice",
      "join",
      "start",
      "relocat",
      "location",
      "where",
      "pune",
      "based",
    ])
  )
    return {
      text: `${profile.displayName} is based in ${profile.location}. ${profile.availability}.`,
      links: [contactLinks[0]],
    };

  if (has(q, ["role", "position", "looking for", "job", "target"]))
    return {
      text: `He is looking for roles such as ${profile.targetRoles.slice(0, 5).join(", ")}.`,
      suggestions: ["Is he available to join?", "What tools does Mahesh use?"],
    };

  // A KPI or term the visitor wants defined
  if (has(q, ["what is", "what does", "define", "meaning", "mean"])) {
    const k = kpiAnswer(q);
    if (k) return k;
  }

  if (has(q, ["limitation", "weak", "caveat", "synthetic", "real data", "fake"])) {
    const p = mainProjects.find((x) => x.slug === lastProject);
    if (p)
      return {
        text: `Limitations of ${p.title}:\n• ${p.limitations.join("\n• ")}`,
        links: [{ label: "Read the case study", href: `/projects/${p.slug}` }],
      };
    return {
      text: "Each project lists its own limitations. The Loan MIS and MIS automation projects use synthetic data made by scripts in their repositories; the sales, churn and retention projects use public datasets. Every case study names its data source.",
      suggestions: mainProjects.slice(0, 3).map((p) => p.title),
    };
  }

  for (const p of mainProjects) {
    if (q.includes(norm(p.title)) || has(q, projectKeys[p.slug] ?? [])) {
      lastProject = p.slug;
      return projectAnswer(p.slug)!;
    }
  }

  if (has(q, ["first", "best", "start with", "recommend", "main project", "strongest"]))
    return {
      ...projectAnswer(mainProjects[0].slug)!,
      text: `A good place to start is the featured project.\n\n${projectAnswer(mainProjects[0].slug)!.text}`,
    };

  if (has(q, ["project", "work", "portfolio", "another", "all"]))
    return {
      text: `${mainProjects.length} end-to-end projects, each from raw data to a checked report:\n${mainProjects
        .map((p, i) => `${i + 1}. ${p.title} (${p.category}): ${p.tools.slice(0, 4).join(", ")}`)
        .join("\n")}\n\nAlso: ${projects
        .filter((p) => p.tier === "supporting")
        .map((p) => p.title)
        .join(", ")}.\n\nAsk about any one for its key finding.`,
      links: mainProjects.map((p) => ({ label: p.title, href: `/projects/${p.slug}` })),
      suggestions: ["Which project should I look at first?", "What are his skills?"],
    };

  if (has(q, ["intern", "experience", "excelr", "company", "worked"])) {
    const interns = experience.filter((x) => x.type === "internship");
    return {
      text: `He is a fresher with ${interns.length} internships:\n• ${interns
        .map((x) => `${x.role}, ${x.company} (${x.period})`)
        .join(
          "\n• ",
        )}\n\nHe also completed the ExcelR Data Science Programme with a Certificate of Excellence (Distinction). His analysis work is shown in the projects.`,
      links: [{ label: "Experience", href: "/#experience" }],
    };
  }

  if (
    has(q, [
      "education",
      "degree",
      "college",
      "university",
      "study",
      "studied",
      "qualification",
      "graduat",
      "bsc",
    ])
  )
    return {
      text: education.map((e) => `${e.title}, ${e.institution} (${e.period})`).join("\n"),
    };

  if (has(q, ["certif", "course", "credential"]))
    return {
      text: `Certificates:\n• ${credentials.map((c) => `${c.name} (${c.issuer}${c.year ? `, ${c.year}` : ""})`).join("\n• ")}`,
      links: [
        { label: "Certifications section", href: "/#certifications" },
        ...credentials
          .filter((c) => c.verifyUrl)
          .slice(0, 4)
          .map((c) => ({ label: `Verify: ${c.issuer}`, href: c.verifyUrl })),
      ],
      suggestions: ["Education", "Email Mahesh"],
    };

  if (has(q, ["power bi", "dashboard", "tableau"]))
    return {
      text: "Power BI is one of his core tools. His Retail Sales Transaction Dashboard is a one-page Power BI report with KPI cards, six charts and slicers for customer type, payment method and store. The Loan MIS project also has a one-page Excel dashboard.",
      links: [
        { label: "Power BI dashboard", href: "/#retail-sales-power-bi" },
        { label: "Loan MIS case study", href: "/projects/loan-portfolio-collections-mis" },
      ],
    };

  if (
    has(q, ["skill", "tool", "sql", "python", "excel", "pandas", "stack", "know", "tech", "can he"])
  )
    return {
      text: `${skillGroups
        .map((g) => {
          const used = projects.filter((p) => p.tools.some((t) => g.match.includes(t)));
          return `${g.name}: ${g.items.join(", ")}${used.length ? ` (used in ${used.length} project${used.length > 1 ? "s" : ""}, e.g. ${used[0].title})` : ""}`;
        })
        .join("\n\n")}\n\nFocus areas: ${profile.focusAreas.join(", ")}.`,
      links: [{ label: "Skills section", href: "/#skills" }],
      suggestions: ["Show all projects", "Certificates"],
    };

  if (has(q, ["salary", "ctc", "package", "expect"]))
    return {
      text: "That's best discussed with Mahesh directly.",
      links: [contactLinks[0]],
    };

  if (has(q, ["about", "tell me", "summary", "who is", "mahesh"]))
    return { text: profile.summary, suggestions: starterQuestions.slice(0, 3) };

  const k = kpiAnswer(q);
  if (k) return k;

  return {
    text: "I don't have an answer for that on this site. I can help with his projects, tools, education, certificates and contact details. For anything else, email works best.",
    links: [contactLinks[0]],
    suggestions: starterQuestions,
  };
}
