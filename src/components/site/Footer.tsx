import { profile } from "@/content";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 py-8 text-sm text-muted-foreground sm:px-8 md:flex-row">
        <span>
          © {new Date().getFullYear()} {profile.displayName}
        </span>
        <span>{profile.headline} · Pune, India</span>
      </div>
    </footer>
  );
}
