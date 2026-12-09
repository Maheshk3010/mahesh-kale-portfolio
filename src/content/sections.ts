// Data for the "How I work" and "Domains" sections, shared with the Mahi guide.

const GH = "https://github.com/Maheshk3010";

/** Each step shows a real result from a project and links to the file that proves it. */
export const steps = [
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

/** Only domains backed by a finished project. All data is public or synthetic practice data. */
export const domains = [
  {
    name: "Banking & lending (BFSI)",
    note: "Synthetic loan book for a fictional NBFC",
    terms: [
      "DPD buckets",
      "SMA-0/1/2, NPA",
      "GNPA %",
      "Collection efficiency",
      "NACH bounce",
      "Roll rates",
      "Vintage",
    ],
    projects: [
      { slug: "loan-portfolio-collections-mis", title: "Loan Portfolio & Collections MIS" },
    ],
  },
  {
    name: "E-commerce & retail",
    note: "Public Olist and UCI Online Retail II data",
    terms: [
      "Revenue & AOV",
      "Delivery vs promise",
      "Late rate",
      "Review scores",
      "Cohort retention",
      "RFM",
    ],
    projects: [
      {
        slug: "sales-performance-intelligence",
        title: "Sales & Delivery Performance Intelligence",
      },
      { slug: "customer-retention-cohort", title: "Customer Retention & Cohort Intelligence" },
    ],
  },
  {
    name: "Customer analytics",
    note: "Public IBM Telco sample and UCI retail data",
    terms: [
      "Churn drivers",
      "Like-with-like comparison",
      "Risk scoring",
      "Lift & capture",
      "Retention offer value",
    ],
    projects: [
      { slug: "customer-churn-analysis", title: "Customer Churn Analysis" },
      { slug: "customer-retention-cohort", title: "Customer Retention & Cohort Intelligence" },
    ],
  },
  {
    name: "Operations MIS",
    note: "Synthetic fulfilment data for a fictional company",
    terms: [
      "Target vs actual",
      "SLA / TAT",
      "On-time %",
      "Ops vs billing reconciliation",
      "Exception lists",
    ],
    projects: [
      {
        slug: "mis-reporting-automation",
        title: "MIS Reporting Automation & Operations Performance",
      },
    ],
  },
] as const;
