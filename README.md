# Helm — marketing site

Landing page for [Helm](https://github.com/sudher1037-cmd/Helm) (kept in a separate public
repo so the app's source stays private while this site is publicly hosted). Next.js +
Tailwind CSS v4 + Framer Motion. Centerpiece is a drag-to-compare "curtain" slider that
reveals the app's dark/light mode screenshots on a mock phone frame.

**Live:** [helmfire.vercel.app](https://helmfire.vercel.app) (primary) ·
`<user>.github.io/helm-marketing` (secondary, GitHub Pages)

⚠️ **Before launch:** the email form in `src/components/EmailForm.tsx` still posts to a
placeholder Formspree endpoint (`YOUR_FORM_ID`) — replace both occurrences with a real
form ID from a Formspree account, or signups silently go nowhere.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploying

This repo deploys two ways at once — the build config in `next.config.ts` detects which
one is running via the `GITHUB_ACTIONS` env var (set automatically by GitHub's runners)
and adapts automatically. No manual switching needed.

### Vercel (recommended — full Next.js, real image optimization)

1. [Import this repo](https://vercel.com/new) in the Vercel dashboard (or `vercel` via the
   CLI, logged in).
2. Set the **Project Name** to `helmfire` during import to get `helmfire.vercel.app` (the
   default would be `helm-marketing`, matching the repo name — Vercel's project name is
   independent of the repo name and directly determines the `*.vercel.app` subdomain).
3. Every push to `main` deploys automatically — no workflow file needed, Vercel's GitHub
   integration handles it.
4. To attach a real custom domain later: **Project → Settings → Domains**, paste the
   domain, add the DNS records Vercel gives you.

This path runs full Next.js (not a static export) — `next/image` does real optimization,
and there's no `/helm-marketing` subpath to work around.

### GitHub Pages (static export, project-page subpath)

Builds via `output: "export"` (a pure static site, no server) and deploys automatically on
every push to `main` via `.github/workflows/deploy.yml`.

**One-time setup** (already done for this repo — kept here in case of a fresh fork):

1. In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Push to `main` (or re-run the workflow from the **Actions** tab) — the site publishes to
   `https://<your-username>.github.io/helm-marketing/`.

**If you rename the repo**, update `repoName` in `next.config.ts` to match — it's the
single source of truth for the subpath (re-exposed to client components as
`NEXT_PUBLIC_BASE_PATH`; see `src/lib/basePath.ts` for why `next/image` needs that
separately from `basePath` itself).

## Updating app screenshots

Screenshots live in `public/screens/{dark,light}/`, named to match between the two
folders (e.g. `01_Verdict_Dashboard.jpg` in both). `src/components/AppPreview.tsx`'s
`screens` array controls which ones show in the curtain-slider chapter switcher.
