// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
//
// Deployment target: Vercel (https://mahesh-kale-portfolio.vercel.app).
// The Lovable config defaults Nitro to Cloudflare Workers. We pin the Vercel preset so local
// and Vercel builds produce the same output (.vercel/output, Build Output API v3).
// Inside the Lovable sandbox the config still forces its own Cloudflare preset, so
// Lovable previews keep working.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    server: { entry: "server" },
  },
  nitro: { preset: "vercel" },
});
