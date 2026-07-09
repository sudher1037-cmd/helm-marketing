// Single source of truth is next.config.ts's `basePath`, re-exposed here as
// NEXT_PUBLIC_BASE_PATH so it's readable from client components — next/image
// needs it manually since basePath applies automatically to <Link>/routing
// but NOT to next/image's `src`, per Next's own basePath docs. Empty outside
// the GitHub Pages build (local dev, Vercel).
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
