# Portfolio session handoff — 2026-12-04

## 1. Project identity and objective

- **Portfolio:** Mahesh Kale — Data Analyst | MIS Executive
- **Live site:** https://mahesh-kale-portfolio.vercel.app/ (still serving the OLD version; nothing deployed this session)
- **Repo:** https://github.com/Maheshk3010/mahesh-kale-portfolio (NOT pushed or modified this session)
- **Goal:** an honest, readable, evidence-backed Data Analytics & MIS portfolio for 2026–27.
- **Target roles:** Data Analyst, MIS Analyst/Executive, Power BI Analyst, BI Analyst, Reporting Analyst, Data Operations Analyst, Operations Analyst, Junior Business Analyst.
- **Primary tools:** SQL, Power BI, Advanced Excel, Python.
- **Out of scope:** the Python Backend & Full-Stack portfolio is a separate future project. Do not mix it in.

## 2. Branch and checkpoint

- **Branch:** `portfolio-upgrade`
- **Checkpoint tag:** `checkpoint-2026-12-04` (points at the checkpoint commit: see `git log -1 checkpoint-2026-12-04`)
- **Implementation commit:** `ec5362b`

## 3. Original backup

- **Tag:** `original-backup` (commit `00d4a68`, also branch `master`): the untouched Lovable export, including the MAHI.AI chatbot and the original content JSON.
- **Original ZIP:** `mahesh-kale-portfolio-main.zip` (the upload, never modified).

## 4. Completed implementation work

See `CHANGES.md` for the full list. In summary:

- TypeScript error fixed, Prettier/ESLint clean, `.vercel` added to the ignore lists.
- Build pinned to the Vercel Nitro preset (`vite.config.ts`). Inside the Lovable sandbox, Lovable still builds for Cloudflare.
- SEO in one place (`src/routes/index.tsx`): canonical URL, Open Graph, Twitter and JSON-LD all on the Vercel URL; sitemap and robots.txt updated.
- Photo self-hosted and optimised (`public/images/`); 1200×630 link-preview image.
- Lovable-only asset references removed; download buttons stay hidden until a resume URL is set.
- Chatbot and admin panel removed (the admin panel opened via `?mahiAdmin=1`); 44 unused UI components and 36 packages removed.
- New typed content layer in `src/content/` with `verified` / `visible` / `status` / `pending` fields.
- Reusable project case study, MIS workflow section, status badges.

## 5. Architecture and sections

- **Stack:** React 19, TanStack Start/Router (SSR, one route `/` plus `/sitemap.xml`), Vite 8, Tailwind CSS 4, Motion, lucide-react, shadcn `button` and `sheet`. Package manager: bun (`bun.lock`); npm works.
- **Content flow:** `src/content/*.json` → `src/content/index.ts` (types and filters) → `src/components/site/*`.
- **Page order** (`src/routes/index.tsx`):
  1. Hero (`#top`)
  2. About (`#about`)
  3. Projects (`#projects`: main case studies + supporting cards)
  4. MIS & Analytics (`#mis`)
  5. Experience (`#experience`: auto-hidden while no entry is verified)
  6. Skills (`#skills`)
  7. Certifications (`#certifications`)
  8. Contact (`#contact`)
  9. Footer
- **Nav:** `src/components/site/navItems.ts`.

## 6. Design direction (approved)

- **Direction:** Premium Futuristic Analytics Command Center, enterprise rather than gaming.
- **Look:** deep charcoal/midnight background; cyan/electric-blue accent (`--primary: oklch(0.76 0.13 222)`); subtle technical grid; restrained glass cards (`glass-card`).
- **Type:** sentence-case headings (Space Grotesk); DM Sans body; Space Mono uppercase only for small labels (`label-mono`, 12 px minimum).
- **Motion:** entrance reveals only; respects reduced motion.
- **Honesty:** no fake "Live/Verified" labels; no fake charts or screenshots; empty fields are not rendered.

## 7. Projects and status

The owner confirmed on 2026-12-04 that all existing Data Analytics & MIS projects are **completed**. Supporting files will be organised and uploaded to GitHub after the website is finished. Repo upload status must not be shown as "in progress".

| Project                                           | Tier       | Owner-confirmed | Current value in projects.json | Action                                  |
| ------------------------------------------------- | ---------- | --------------- | ------------------------------ | --------------------------------------- |
| Sales Performance Intelligence                    | main       | Completed       | completed                      | —                                       |
| SQL Data Warehouse & ETL Pipeline                 | main       | Completed       | completed                      | —                                       |
| MIS Reporting Automation & Operations Performance | main       | Completed       | **in-progress**                | change to completed and fill in content |
| Customer Retention & Cohort Intelligence          | main       | Completed       | **in-progress**                | change to completed and fill in content |
| Supply Chain & Inventory Analytics Control Tower  | main       | New project     | planned                        | set it from the owner's answer          |
| Customer Churn Prediction                         | supporting | Completed       | completed                      | add real model scores                   |
| Product Recommendation System                     | supporting | Completed       | completed                      | —                                       |
| Apple Stock Price Prediction — LSTM               | supporting | Completed       | completed                      | —                                       |
| E-Commerce Sales Analysis                         | supporting | Completed       | completed, visible=false       | add GitHub URL, then make visible       |
| Netflix Popular Movies Analysis                   | supporting | Completed       | completed, visible=false       | add GitHub URL, then make visible       |

## 8. Remaining portfolio work

1. Correct the statuses above. Write the case-study content for MIS and Customer Retention (problem, dataset, implementation, findings, results) from the owner's real project files.
2. Add real evidence per project: Power BI/Excel screenshots in `public/projects/<slug>/`, SQL samples, validation notes, dataset source links (`evidence` field in projects.json).
3. Add the resume PDF (section 12).
4. Un-hide confirmed experience, education and certification entries (`verified: true`).
5. Deploy to a Vercel **preview**, test there, then go to production (only when the owner approves).
6. After the site is finished: organise and upload the project repos to GitHub.

## 9. Pending confirmations from the owner

- **ExcelR:** internship vs training program, and exact dates (education says Jul 2025 – Jan 2026; internship says Jun 2025 – Mar 2026).
- **Sysslan IT Solutions:** dates, location and 3–5 real tasks.
- **Codveda Technologies:** dates, mode and real deliverables.
- **Certifications:** exact names and verification URLs. Is Microsoft DP-900 or a Learn course? Which Oracle credential? The IBM Coursera link? Deloitte is a Forage job simulation, so it needs the Forage link.
- **Dataset sizes and sources:** 50K+ sales records, 7K+ customers, 4 sources / 12 tables.
- **Impact claims:** ~70% / ~60% stay hidden unless a calculation exists.
- **Churn scores:** the real model scores.
- **Supply Chain project:** has it started? What is its scope?
- **Hidden projects:** GitHub URLs for E-Commerce and Netflix.
- **Phone number:** keep it public? (`contact.json` → `showPhone`).

## 10. Test results

**Run and passed (2026-12-04):**

- `tsc --noEmit`: 0 errors.
- `eslint .`: 0 errors, 1 warning (shadcn `button.tsx`, fast-refresh only).
- `prettier --check`: pass.
- `npm run build`: success; output in `.vercel/output`.
- **Chromium test on the dev server** at 1440/1280/820/375/320 px:
  - no horizontal overflow, no text under 12 px, no console errors;
  - all in-page links resolve; the mobile menu navigates;
  - the admin parameter does nothing; images, sitemap and robots.txt return 200.

**Not tested:**

- the live or preview Vercel deployment;
- whether the external GitHub and LinkedIn links open (no web access in this session);
- Lighthouse scores, real devices and Safari/Firefox;
- `npm start` (vite preview does not work with Vercel output; use `npm run dev`).

## 11. Exact next task for the next session

Update `src/content/projects.json`:

1. Set `mis-reporting-automation` and `customer-retention-cohort` to `"status": "completed"`.
2. Fill in their `objective`, `dataset`, `implementation`, `findings` and `results` using information the owner supplies from the real project files.
3. Then apply the owner's answers to section 9.

No new research or audit is needed.

## 12. How to resume

Restore from the bundle:

```bash
git clone mahesh-kale-portfolio-git-backup.bundle mahesh-kale-portfolio
cd mahesh-kale-portfolio
git checkout portfolio-upgrade        # tags: original-backup, checkpoint-2026-12-04
```

Or unzip `mahesh-kale-portfolio-session-checkpoint.zip` (it includes `.git`).

Then:

```bash
bun install            # or: npm install
npm run dev            # http://localhost:5173 (vite --host 0.0.0.0)
npx tsc --noEmit && npx eslint . && npm run build
```

**Resume PDF:** put it at `public/resume/Mahesh_Kale_Resume.pdf` and set `url` in `src/content/resume.json` to `/resume/Mahesh_Kale_Resume.pdf`.

**Deploying (only when approved):** push `portfolio-upgrade`, open a pull request, and check the Vercel preview. The build command is `npm run build`; Vercel detects `.vercel/output` automatically.
