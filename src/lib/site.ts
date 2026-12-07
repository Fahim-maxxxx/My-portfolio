import { profile } from "@/content/profile";

/**
 * Resolves the canonical site origin without hardcoding a guessed domain.
 * Priority: explicit NEXT_PUBLIC_SITE_URL, then Vercel's production URL, then profile fallback (local dev).
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;

  return profile.siteUrl;
}
