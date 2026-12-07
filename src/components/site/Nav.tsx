import { Download, Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { hasResume, profile, resume } from "@/content";
import { navItems } from "./navItems";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Highlight sections only on the home page; on project pages no item is "current".
    if (window.location.pathname !== "/") return;
    setActive("#top");
    const sections = navItems
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.2, 0.5] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${scrolled ? "border-border bg-background/92" : "border-transparent bg-background/60"}`}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8"
        aria-label="Primary"
      >
        <a href="/#top" className="min-w-0 font-display text-lg font-bold tracking-tight">
          {profile.displayName}
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map(({ href, label }) => (
            <li key={href}>
              <a
                href={`/${href}`}
                aria-current={active === href ? "location" : undefined}
                className="nav-link px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          {hasResume && (
            <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
              <a href={resume.url} download={resume.filename}>
                <Download /> Resume
              </a>
            </Button>
          )}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="min-h-11 min-w-11 lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent className="border-border bg-background p-6">
              <SheetTitle className="font-display text-xl">Menu</SheetTitle>
              <SheetDescription className="sr-only">Jump to a section</SheetDescription>
              <ul className="mt-6 grid">
                {navItems.map(({ href, label }) => (
                  <li key={href}>
                    <SheetClose asChild>
                      <a
                        href={`/${href}`}
                        aria-current={active === href ? "location" : undefined}
                        className={`block border-b border-border py-3.5 text-lg font-medium ${active === href ? "text-primary" : "text-foreground"}`}
                      >
                        {label}
                      </a>
                    </SheetClose>
                  </li>
                ))}
              </ul>
              {hasResume &&
                resume.versions.map((v, i) => (
                  <Button
                    key={v.url}
                    asChild
                    variant={i === 0 ? "default" : "outline"}
                    className={`${i === 0 ? "mt-6" : "mt-2"} w-full`}
                  >
                    <a href={v.url} download={v.filename}>
                      <Download /> {v.label}
                    </a>
                  </Button>
                ))}
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
