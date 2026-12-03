# Portfolio upgrade — change record (Phase 2)

Branch: `portfolio-upgrade` · Backup: git tag `original-backup` (the untouched Lovable export, including the MAHI.AI chatbot, admin panel and the original content JSON).
To see everything that changed: `git diff original-backup portfolio-upgrade --stat`

## Removed (with reason)

| What                                                                                                                                                                                                                       | Why                                                                                                                                                                                                         |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/mahi/**` (chat engine, intent detector, admin, analytics, voice, knowledge JSON) and `src/components/site/mahi/**`, `MahiAI.tsx`                                                                                      | A keyword-matching chatbot (not a live AI model) that repeated page content; about 4,000 lines and ~61 KB of JS. The admin panel opened for anyone via `?mahiAdmin=1`. The content moved to `src/content/`. |
| `AnalyticsSnapshot.tsx`, `RealWorkPreview.tsx`, `TechnicalArchive.tsx`, `ProfessionalSnapshot.tsx`, `Dashboard.tsx`, `ProjectWorkflow.tsx`, `SectionTransition.tsx`, `ScrollSignal.tsx`, `CountUp.tsx`, `PipelineFlow.tsx` | Duplicate or decorative sections, the unsupported "live diagnostics" stats, and a data-free "dashboard". Merged into About / Projects / MIS & Analytics.                                                    |
| 44 of 46 `components/ui/*` files, `hooks/use-mobile.tsx`                                                                                                                                                                   | Never imported by the site.                                                                                                                                                                                 |
| 36 npm packages (Radix extras, recharts, zod, react-hook-form, date-fns, cmdk, vaul, sonner, embla, input-otp, day-picker, resizable-panels)                                                                               | Unused after the above. `package.json` and `bun.lock` were both updated.                                                                                                                                    |
| `src/assets/*.asset.json`                                                                                                                                                                                                  | Pointed to Lovable-only asset URLs (`/__l5e/...`) that don't exist on Vercel.                                                                                                                               |
| `public/maheshkale_pic.jpeg`                                                                                                                                                                                               | Replaced by optimised copies in `public/images/`.                                                                                                                                                           |
| `nul`, `.lovable/plan/*`, `roadmap.md`                                                                                                                                                                                     | Development leftovers.                                                                                                                                                                                      |
| ~900 lines of scene/scan animation CSS                                                                                                                                                                                     | Decorative looping animations attached to removed sections.                                                                                                                                                 |

## Added

- `src/content/*.json` + `src/content/index.ts`: the single, typed content source with `verified` / `visible` / `status` / `pending` fields.
- `components/site/ProjectCaseStudy.tsx`: a reusable case-study layout (Problem → Objective → Dataset → Tools → Implementation → Findings → Results → Limitations → Evidence → GitHub).
- `components/site/MisWorkflow.tsx`, `StatusBadge.tsx`, `navItems.ts`.
- `public/images/mahesh-kale-{480,800}.{webp,jpg}` (25–98 KB, down from a 2.3 MB PNG) and `og-mahesh-kale.jpg` (1200×630).

## Modified

`src/routes/index.tsx`, `src/routes/__root.tsx`, `src/routes/sitemap[.]xml.ts`, `public/robots.txt`, `src/styles.css`, `vite.config.ts`, `eslint.config.js`, `.gitignore`, `package.json`, `bun.lock`, and `Hero`, `Nav`, `About`, `Projects`, `Experience`, `Skills`, `Certifications`, `Contact`, `Footer`, `Section` in `components/site/`.

## Session 2026-12-04 — status at checkpoint

### Done this session

- Phase 1 audit (delivered separately as `Portfolio_Audit_Mahesh_Kale.md`).
- Phase 2 implementation (everything above), committed as `ec5362b`.
- Checkpoint: `PORTFOLIO_SESSION_HANDOFF_2026-12-04.md` added; tag `checkpoint-2026-12-04`.

### Pending (not done)

- **Status correction confirmed by owner on 2026-12-04:** all existing Data Analytics & MIS projects are COMPLETED. In `src/content/projects.json`, `mis-reporting-automation` and `customer-retention-cohort` are still `in-progress` and must be changed to `completed`, with their case-study content filled in. Deliberately not changed during the checkpoint (no-development rule).
- Personal and evidence confirmations (listed in the handoff, section 9).
- Resume PDF, project screenshots, test on Vercel preview. No GitHub uploads and no production deploy yet.
