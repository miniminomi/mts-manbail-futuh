export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-01-01";

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

const rawProjectId = (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "").trim();

export const isSanityConfigured =
  rawProjectId.length > 0 &&
  rawProjectId !== "your-project-id" &&
  /^[a-z0-9-]+$/.test(rawProjectId);

export const projectId = isSanityConfigured ? rawProjectId : "";
