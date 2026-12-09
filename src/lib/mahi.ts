// Mahi, the portfolio guide: answers visitor questions from the site's own content files.
// Keyword matching only. No outside AI service, no network calls, nothing stored or tracked.
// Every answer is built from src/content, so it can never say more than the site already says.
import kpisJson from "@/content/kpis.json";
import { domains, steps } from "@/content/sections";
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
  "retail-sales-power-bi": ["power bi dashboard", "retail dashboard", "retail sales", "pbix"],
  "ecommerce-sales-analysis": [
    "superstore",
    "ecommerce sales analysis",
    "e-commerce sales analysis",
  ],
  "netflix-movies-analysis": ["netflix"],
  "product-recommendation-system": ["recommendation", "recommender", "amazon"],
  "apple-stock-lstm": ["apple", "stock", "lstm", "arima", "forecast"],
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

const projectUrl = (p: (typeof projects)[number]) =>
  p.tier === "main" ? `/projects/${p.slug}` : `/#${p.slug}`;

function findProject(q: string) {
  return (
    projects.find((p) => q.includes(norm(p.title))) ??
    projects.find((p) => has(q, projectKeys[p.slug] ?? []))
  );
}

/** A question about one part of a project: its limits, tools, data, findings, code or method. */
function projectDetail(q: string, p: (typeof projects)[number]): MahiAnswer | null {
  const links: MahiLink[] = [
    {
      label: p.tier === "main" ? "Read the case study" : "See it on the site",
      href: projectUrl(p),
    },
  ];
  if (p.github) links.push({ label: "Code on GitHub", href: p.github });
  if (p.notebook) links.push({ label: "Kaggle notebook", href: p.notebook });
  const list = (xs: string[]) => "• " + xs.join("\n• ");
  if (has(q, ["limitation", "weak", "caveat", "problem with", "drawback"]) && p.limitations.length)
    return { text: `Limitations of ${p.title}:\n${list(p.limitations)}`, links };
  if (has(q, ["tool", "tech", "stack", "built with", "language", "library"]))
    return { text: `${p.title} uses ${p.tools.join(", ")}.`, links };
  if (has(q, ["data", "dataset", "source", "synthetic", "real"]))
    return { text: `${p.title} data: ${p.dataset} Source: ${p.datasetSource}`, links };
  if (
    has(q, ["finding", "result", "insight", "outcome", "learn"]) &&
    (p.findings.length || p.results.length)
  )
    return {
      text: `${p.title}, what came out of it:\n${list([...p.findings, ...p.results].slice(0, 5))}`,
      links,
    };
  if (has(q, ["github", "code", "repo", "link", "notebook", "kaggle"]))
    return { text: `Here is where to see ${p.title}.`, links };
  if (
    has(q, ["how", "method", "approach", "steps", "implement", "process"]) &&
    p.implementation.length
  )
    return { text: `How ${p.title} was built:\n${list(p.implementation.slice(0, 5))}`, links };
  if (has(q, ["why", "problem", "goal", "objective", "purpose"]) && (p.problem || p.objective))
    return { text: `${p.problem} ${p.objective}`.trim(), links };
  return null;
}

/** Last resort: score every piece of site content by shared words and answer from the best match. */
const stop = new Set(
  "the a an and or of to in on for with is are was were what which who how does do did his he him about tell me show please can you this that from at by it its".split(
    " ",
  ),
);
const words = (t: string) =>
  norm(t)
    .split(" ")
    .filter((w) => w.length > 2 && !stop.has(w));
type Doc = { text: string; links?: MahiLink[] };
let index: { doc: Doc; bag: Set<string> }[] | null = null;
function buildIndex() {
  const docs: Doc[] = [];
  for (const p of projects)
    docs.push({
      text: `${p.title} (${p.category}): ${p.summary}${p.findings[0] ? ` Key finding: ${p.findings[0]}` : ""}`,
      links: [{ label: p.title, href: projectUrl(p) }],
    });
  for (const e of experience)
    docs.push({
      text: `${e.role}, ${e.company} (${e.period}): ${e.responsibilities.join(" ")}`,
      links: [{ label: "Experience", href: "/#experience" }],
    });
  for (const e of education)
    docs.push({
      text: `${e.title}, ${e.institution} (${e.period})${e.grade ? `. ${e.grade}` : ""}`,
    });
  for (const c of credentials)
    docs.push({
      text: `${c.name}: ${c.issuer}${c.year ? `, ${c.year}` : ""}`,
      links: c.verifyUrl
        ? [{ label: "Verify", href: c.verifyUrl }]
        : [{ label: "Certifications", href: "/#certifications" }],
    });
  for (const d of domains)
    docs.push({
      text: `${d.name} (${d.note}): ${d.terms.join(", ")}. Projects: ${d.projects.map((x) => x.title).join(", ")}.`,
      links: d.projects.map((x) => ({ label: x.title, href: `/projects/${x.slug}` })),
    });
  for (const st of steps)
    docs.push({
      text: `How he works, "${st.title}": ${st.what} Example: ${st.proof}`,
      links: [{ label: st.file, href: st.href }],
    });
  for (const k of kpis)
    docs.push({
      text: `${k.name}: ${k.definition}`,
      links: [{ label: "KPI dictionary", href: "/kpis" }],
    });
  docs.push({
    text: `${profile.displayName}: ${profile.summary} Target roles: ${profile.targetRoles.join(", ")}. Focus: ${profile.focusAreas.join(", ")}.`,
  });
  for (const pp of profile.proofPoints) docs.push({ text: `${pp.value} ${pp.label}.` });
  index = docs.map((doc) => ({ doc, bag: new Set(words(doc.text)) }));
}
function searchSite(q: string): MahiAnswer | null {
  if (!index) buildIndex();
  const qw = words(q);
  if (!qw.length) return null;
  let best: Doc | null = null;
  let bestScore = 0;
  for (const { doc, bag } of index!) {
    const score =
      qw.filter((w) => bag.has(w) || [...bag].some((b) => b.startsWith(w) && w.length > 4)).length /
      qw.length;
    if (score > bestScore) [best, bestScore] = [doc, score];
  }
  const hits = Math.round(bestScore * qw.length);
  return best && bestScore >= 0.5 && (hits >= 2 || qw.length === 1)
    ? { text: best.text, links: best.links }
    : null;
}

export function answer(raw: string): MahiAnswer {
  const q = norm(raw);
  if (!q) return { text: "Ask me about Mahesh's projects, skills, education or how to reach him." };

  if (
    q.split(" ").some((w) => ["hi", "hii", "hello", "hey", "namaste"].includes(w)) &&
    q.split(" ").length <= 3
  )
    return {
      text: `Hi! I'm Mahi. I can tell you about ${profile.displayName}'s work using only what is on this site.`,
      suggestions: starterQuestions,
    };

  if (has(q, ["who are you", "are you ai", "are you a bot", "chatgpt", "mahi"]))
    return {
      text: "I'm a simple guide built into this site. I match keywords in your question to the site's own content. I don't use an AI service, and I don't save what you type.",
    };

  if (has(q, ["why hire", "why should", "strength", "stand out", "unique", "why him"]))
    return {
      text: `${profile.summary}\n\nProof on this site:\n• ${profile.proofPoints.map((pp) => `${pp.value} ${pp.label}`).join("\n• ")}`,
      links: [{ label: "Projects", href: "/#projects" }, contactLinks[0]],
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

  if (has(q, ["kaggle", "notebook"])) {
    const nb = projects.filter((p) => p.notebook);
    return {
      text: `Kaggle notebooks:\n• ${nb.map((p) => p.title).join("\n• ")}`,
      links: nb.map((p) => ({ label: p.title, href: p.notebook! })),
    };
  }

  const step = steps.find((st) => has(q, [norm(st.title.split(" ")[0]).slice(0, 7)]));
  if (step && has(q, ["how", "approach", "process", "does he", "way"]))
    return {
      text: `How he works, "${step.title}": ${step.what}\n\nExample: ${step.proof} (${step.project})`,
      links: [
        { label: step.file, href: step.href },
        { label: "How I work", href: "/#how-i-work" },
      ],
    };
  if (has(q, ["how does he work", "how he works", "his process", "his approach", "workflow"]))
    return {
      text: `His process in five steps:\n${steps.map((st, i) => `${i + 1}. ${st.title}: ${st.what}`).join("\n")}`,
      links: [{ label: "How I work", href: "/#how-i-work" }],
    };

  const company = experience.find((e) => has(q, [norm(e.company.split(/[ ,(]/)[0])]));
  if (company && norm(company.company.split(/[ ,(]/)[0]).length > 3)
    return {
      text: `${company.role}, ${company.company} (${company.period}, ${company.location}):\n• ${company.responsibilities.join("\n• ")}${company.tools.length ? `\nTools: ${company.tools.join(", ")}.` : ""}`,
      links: [{ label: "Experience", href: "/#experience" }],
    };

  const proj = findProject(q);
  if (proj) {
    lastProject = proj.slug;
    const detail = projectDetail(q, proj);
    if (detail) return detail;
    if (proj.tier === "supporting")
      return {
        text: `${proj.title} (${proj.category}): ${proj.summary}${proj.findings[0] ? `\n\nKey finding: ${proj.findings[0]}` : ""}\n\nTools: ${proj.tools.join(", ")}.`,
        links: [
          { label: "See it on the site", href: projectUrl(proj) },
          ...(proj.github ? [{ label: "GitHub", href: proj.github }] : []),
          ...(proj.notebook ? [{ label: "Kaggle notebook", href: proj.notebook }] : []),
        ],
      };
    return projectAnswer(proj.slug)!;
  }
  if (lastProject && q.split(" ").length <= 6 && !has(q, ["projects", "many", "all"])) {
    const p = projects.find((x) => x.slug === lastProject);
    const detail = p && projectDetail(q, p);
    if (detail) return detail;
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

  if (
    has(q, [
      "about",
      "tell me",
      "summary",
      "who is",
      "mahesh",
      "what does he do",
      "introduce",
      "profile",
    ])
  )
    return { text: profile.summary, suggestions: starterQuestions.slice(0, 3) };

  const k = kpiAnswer(q);
  if (k) return k;

  const found = searchSite(q);
  if (found) return found;

  return {
    text: "I don't have an answer for that on this site. I can help with his projects, tools, education, certificates and contact details. For anything else, email works best.",
    links: [contactLinks[0]],
    suggestions: starterQuestions,
  };
}
