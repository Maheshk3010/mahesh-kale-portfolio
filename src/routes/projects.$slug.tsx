import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { MahiGuide } from "@/components/site/MahiGuide";
import { ProjectCaseStudy } from "@/components/site/ProjectCaseStudy";
import { mainProjects, projects, site } from "@/content";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { slug: project.slug };
  },
  head: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) return { meta: [{ title: `Project not found | ${site.title}` }] };
    const url = `${site.url}/projects/${project.slug}`;
    const title = `${project.title} | Mahesh Kale`;
    const image = project.evidence.screenshots[0]
      ? `${site.url}${project.evidence.screenshots[0].src}`
      : site.image;
    return {
      meta: [
        { title },
        { name: "description", content: project.summary },
        { property: "og:type", content: "article" },
        { property: "og:title", content: title },
        { property: "og:description", content: project.summary },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: project.summary },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { slug } = Route.useLoaderData();
  const project = projects.find((p) => p.slug === slug)!;
  const i = mainProjects.findIndex((p) => p.slug === slug);
  const prev = i > 0 ? mainProjects[i - 1] : undefined;
  const next = i >= 0 && i < mainProjects.length - 1 ? mainProjects[i + 1] : undefined;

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
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-24 sm:px-8 sm:pt-28">
          <a
            href="/#projects"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All projects
          </a>
          <div className="mt-4">
            <ProjectCaseStudy project={project} headingLevel="h1" />
          </div>
          {(prev || next) && (
            <nav
              aria-label="More projects"
              className="mt-10 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
            >
              {prev ? (
                <Link
                  to="/projects/$slug"
                  params={{ slug: prev.slug }}
                  className="glass-card flex min-h-20 flex-col justify-center p-5 hover:border-primary"
                >
                  <span className="flex items-center gap-2 label-mono text-muted-foreground">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Previous
                  </span>
                  <span className="mt-2 font-display font-bold">{prev.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link
                  to="/projects/$slug"
                  params={{ slug: next.slug }}
                  className="glass-card flex min-h-20 flex-col justify-center p-5 text-right hover:border-primary"
                >
                  <span className="flex items-center justify-end gap-2 label-mono text-muted-foreground">
                    Next <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="mt-2 font-display font-bold">{next.title}</span>
                </Link>
              )}
            </nav>
          )}
        </div>
      </main>
      <Footer />
      <MahiGuide />
    </MotionConfig>
  );
}
