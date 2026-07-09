# Helm — marketing site

Landing page for [Helm](https://github.com/sudher1037-cmd/Helm) (kept in a separate public
repo so the app's source stays private while this site is publicly hosted). Next.js +
Tailwind CSS v4 + Framer Motion. Centerpiece is a drag-to-compare "curtain" slider that
reveals the app's dark/light mode screenshots on a mock phone frame.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploying to GitHub Pages

This repo builds via `output: "export"` (a pure static site, no server) and deploys
automatically on every push to `main` via `.github/workflows/deploy.yml`.

**One-time setup**, after this repo exists on GitHub:

1. Push this code to the repo (see below).
2. In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main` (or re-run the workflow from the **Actions** tab) — the site publishes to
   `https://<your-username>.github.io/helm-marketing/`.

**If you rename the repo** or move to a custom domain, update `repoName` in
`next.config.ts` and the matching constant in `src/lib/basePath.ts` — both must stay in
sync (`next/image`'s `src` doesn't pick up `basePath` automatically, unlike `<Link>`, so
it's applied manually via that constant). Drop `basePath`/`assetPrefix` entirely once
served from a custom domain (no sub-path needed at a domain root).

## Updating app screenshots

Screenshots live in `public/screens/{dark,light}/`, named to match between the two
folders (e.g. `01_Verdict_Dashboard.jpg` in both). `src/components/AppPreview.tsx`'s
`screens` array controls which ones show in the curtain-slider chapter switcher.
