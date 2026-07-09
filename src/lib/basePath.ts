// Must match `basePath` in next.config.ts. Kept as one source of truth so
// local dev (no prefix) and the GitHub Pages project-page build (prefixed)
// both resolve `next/image` src paths correctly — basePath applies
// automatically to <Link>/routing but NOT to next/image's `src`, per Next's
// own basePath docs.
export const basePath = process.env.NODE_ENV === "production" ? "/helm-marketing" : "";
