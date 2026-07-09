import type { NextConfig } from "next";

// Repo name for the GitHub Pages project-page URL: https://<user>.github.io/helm-marketing/
// Drop basePath/assetPrefix entirely once this is served from a custom domain instead.
// Conditioned on NODE_ENV (not just `output: export`) so `npm run dev` still
// serves from plain localhost:3000 — only the production build (what the
// GitHub Actions workflow runs) gets the /helm-marketing prefix. Must stay in
// sync with src/lib/basePath.ts, which next/image needs separately since
// basePath auto-applies to <Link>/routing but not to next/image's `src`.
const repoName = "helm-marketing";
const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath: isProd ? `/${repoName}` : "",
  assetPrefix: isProd ? `/${repoName}/` : "",
};

export default nextConfig;
