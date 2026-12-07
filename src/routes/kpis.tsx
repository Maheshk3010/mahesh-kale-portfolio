import { Link, createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { MahiGuide } from "@/components/site/MahiGuide";
import kpiData from "@/content/kpis.json";
import { projects, site } from "@/content";

const title = "KPI dictionary | Mahesh Kale";
const description =
  "Definitions, denominators and notes for every KPI used in Mahesh Kale's projects: lending MIS, operations MIS, e-commerce and customer analytics.";

export const Route = createFileRoute("/kpis")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${site.url}/kpis` },
      { property: "og:image", content: site.image },
    ],
    links: [{ rel: "canonical", href: `${site.url}/kpis` }],
  }),
  component: KpiPage,
});

const domainOrder = [
  "Banking & lending (BFSI)",
  "Operations MIS",
  "E-commerce & retail",
  "Customer analytics",
];

function KpiPage() {
  const groups = domainOrder
    .map((d) => ({ domain: d, items: kpiData.kpis.filter((k) => k.domain === d) }))
    .filter((g) => g.items.length);
  const titleOf = (slug: string) => projects.find((p) => p.slug === slug)?.title ?? slug;

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only z-[100] bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <Nav />
      <main id="main-content" className="relative min-h-screen text-foreground">
        <div className="mx-auto max-w-5xl px-5 pb-20 pt-24 sm:px-8 sm:pt-28">
          <a
            href="/#how-i-work"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
          </a>
          <p className="label-mono mt-6 text-primary">Reference</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            KPI dictionary
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">
            The KPIs used in my projects, with their definitions and denominators. Most are copied
            from each project's documentation, so the site and the code say the same thing; the
            churn terms (AUC, lift and capture) are standard definitions written in plain words.
          </p>
          <nav aria-label="Jump to a domain" className="mt-6 flex flex-wrap gap-2">
            {groups.map((g) => (
              <a key={g.domain} href={`#${slug(g.domain)}`} className="tag hover:text-foreground">
                {g.domain}
              </a>
            ))}
          </nav>

          {groups.map((g) => (
            <section
              key={g.domain}
              id={slug(g.domain)}
              className="mt-12 scroll-mt-24"
              aria-labelledby={`${slug(g.domain)}-h`}
            >
              <h2 id={`${slug(g.domain)}-h`} className="font-display text-2xl font-bold">
                {g.domain}
              </h2>
              <dl className="mt-4 divide-y divide-border border-y border-border">
                {g.items.map((k) => (
                  <div key={k.name} className="grid gap-2 py-5 md:grid-cols-[14rem_1fr]">
                    <dt className="font-display font-bold">{k.name}</dt>
                    <dd>
                      <p className="leading-7">{k.definition}</p>
                      {k.note && (
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">{k.note}</p>
                      )}
                      <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                        <Link
                          to="/projects/$slug"
                          params={{ slug: k.project }}
                          className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline"
                        >
                          Used in: {titleOf(k.project)}
                        </Link>
                        {k.source && (
                          <a
                            href={k.source}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center gap-1 text-muted-foreground hover:text-foreground"
                          >
                            Definition on GitHub{" "}
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            <span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        )}
                      </p>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </main>
      <Footer />
      <MahiGuide />
    </MotionConfig>
  );
}

function slug(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
