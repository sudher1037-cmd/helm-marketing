import type { NextConfig } from "next";

// This site deploys two ways: a static export for GitHub Pages (project-page
// URL, needs a /helm-marketing subpath) and a native build on Vercel (root
// domain, full Next.js — real image optimization instead of the static
// export's unoptimized <img> fallback). GITHUB_ACTIONS is set automatically
// by GitHub's own runners, so this only needs to key off that — NOT
// NODE_ENV, since Vercel's production build also sets NODE_ENV=production
// and would wrongly inherit the GitHub Pages-only settings otherwise.
//
// Drop this whole conditional (keep only the Vercel branch) once GitHub
// Pages is retired in favor of a custom domain on Vercel.
//
// basePath is computed once here and re-exposed as NEXT_PUBLIC_BASE_PATH
// (see src/lib/basePath.ts) because next/image's `src` doesn't pick up
// `basePath` automatically the way <Link> does, and that value needs to
// reach client components — a bare, non-prefixed env var read in
// next.config.ts is server/build-time only and would NOT get inlined into
// the client bundle, unlike NEXT_PUBLIC_-prefixed ones.
const repoName = "helm-marketing";
const isGithubPages = process.env.GITHUB_ACTIONS === "true";
const basePath = isGithubPages ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  ...(isGithubPages
    ? {
        output: "export",
        images: { unoptimized: true },
        basePath,
        assetPrefix: `${basePath}/`,
      }
    : {}),
};

export default nextConfig;
