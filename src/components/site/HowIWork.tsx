import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { inView, revealUp, stagger } from "@/lib/motion";
import { Section } from "./Section";

const GH = "https://github.com/Maheshk3010";

/** Each step shows a real result from a project and links to the file that proves it. */
const steps = [
  {
    title: "Raw data",
    what: "Start from the exports as they arrive, and write down what is wrong with them.",
    proof:
      "11,588 order rows arrived; 60 were exact duplicates and 461 branch names were spelled differently.",
    project: "MIS Reporting (synthetic data)",
    href: `${GH}/MIS-Reporting-Automation-Operations-Performance/blob/main/output/validation_log.csv`,
    file: "validation_log.csv",
  },
  {
    title: "Clean & validate",
    what: "Every rule is logged with the rows it touched. Bad rows go to an exception list, not the bin.",
    proof: "70 rows excluded, each with a reason and an owner to follow up.",
    project: "MIS Reporting (synthetic data)",
    href: `${GH}/MIS-Reporting-Automation-Operations-Performance/blob/main/output/exceptions.csv`,
    file: "exceptions.csv",
  },
  {
    title: "Reconcile",
    what: "Match one system against another, so totals that don't agree are found before the report goes out.",
    proof: "40 shipped orders worth ₹1.30 lakh had never been invoiced.",
    project: "MIS Reporting (synthetic data)",
    href: `${GH}/MIS-Reporting-Automation-Operations-Performance/blob/main/output/reconciliation_summary.csv`,
    file: "reconciliation_summary.csv",
  },
  {
    title: "Check twice",
    what: "KPIs are rebuilt in SQL and the run stops if SQL and Python disagree. Excel recalculates them with formulas.",
    proof:
      "All 5 projects have an SQL cross-check; the Loan MIS workbook's Checks sheet shows 8 of 8 YES.",
    project: "Loan Portfolio & Collections MIS",
    href: `${GH}/Loan-Portfolio-Collections-MIS/blob/main/src/sql_check.py`,
    file: "sql_check.py",
  },
  {
    title: "Report & decide",
    what: "Say what the number means, what it doesn't prove, and what to do next.",
    proof:
      "GNPA reached 5.8%, but at the June book size it would be 4.5%, so part of the rise is the smaller book.",
    project: "Loan Portfolio & Collections MIS",
    href: "/projects/loan-portfolio-collections-mis",
    file: "case study",
  },
] as const;

export function HowIWork() {
  return (
    <Section
      id="how-i-work"
      eyebrow="How I work"
      title="From messy exports to a report people can check"
      description="The same five steps run through every project. Each one below shows a real result and links to the file behind it."
    >
      <motion.ol
        variants={stagger(0, 0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={inView}
        className="relative grid gap-4 lg:grid-cols-5"
      >
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 top-[1.15rem] hidden h-px origin-left bg-primary/60 lg:block"
          variants={{
            hidden: { scaleX: 0 },
            visible: { scaleX: 1, transition: { duration: 1.1 } },
          }}
        />
        {steps.map((s, i) => {
          const external = s.href.startsWith("http");
          return (
            <motion.li key={s.title} variants={revealUp} className="relative flex flex-col">
              <span className="relative z-10 flex h-9 w-9 items-center justify-center border border-primary bg-background font-mono text-sm font-bold text-primary">
                {i + 1}
              </span>
              <div className="glass-card mt-4 flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{s.what}</p>
                <div className="mt-4 flex-1 border-l-2 border-primary pl-3">
                  <p className="text-sm leading-6 text-foreground">{s.proof}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{s.project}</p>
                </div>
                <a
                  href={s.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-mono text-xs text-primary hover:underline"
                >
                  {s.file.split("_").join("_\u200b")}
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {external && <span className="sr-only"> (opens GitHub in a new tab)</span>}
                </a>
              </div>
            </motion.li>
          );
        })}
      </motion.ol>
      <p className="mt-8 text-sm text-muted-foreground">
        Every KPI behind these numbers is defined in the{" "}
        <Link to="/kpis" className="font-semibold text-primary underline underline-offset-4">
          KPI dictionary
        </Link>
        .
      </p>
    </Section>
  );
}
