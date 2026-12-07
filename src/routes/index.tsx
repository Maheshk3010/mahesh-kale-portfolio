import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Projects } from "@/components/site/Projects";
import { HowIWork } from "@/components/site/HowIWork";
import { Domains } from "@/components/site/Domains";
import { Experience } from "@/components/site/Experience";
import { Skills } from "@/components/site/Skills";
import { Certifications } from "@/components/site/Certifications";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { MahiGuide } from "@/components/site/MahiGuide";
import { contact, profile, site } from "@/content";

// All page-level SEO lives here (title, description, canonical, Open Graph, Twitter, JSON-LD).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: site.title },
      { name: "description", content: site.description },
      { property: "og:site_name", content: profile.displayName },
      { property: "og:title", content: site.title },
      { property: "og:description", content: site.description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: `${site.url}/` },
      { property: "og:image", content: site.image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: site.title },
      { name: "twitter:description", content: site.description },
      { name: "twitter:image", content: site.image },
    ],
    links: [{ rel: "canonical", href: `${site.url}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.fullName,
          url: `${site.url}/`,
          image: `${site.url}/images/mahesh-kale-800.jpg`,
          jobTitle: "Data Analyst",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Pune",
            addressRegion: "Maharashtra",
            addressCountry: "IN",
          },
          sameAs: [contact.github, contact.linkedin, contact.kaggle],
          knowsAbout: [...profile.coreTools, ...profile.focusAreas],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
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
        <Hero />
        <About />
        <Projects />
        <HowIWork />
        <Domains />
        <Experience />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <MahiGuide />
    </MotionConfig>
  );
}
