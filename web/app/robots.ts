import type { MetadataRoute } from "next";

import { getAppBaseUrl } from "@/lib/public-content";

export default function robots(): MetadataRoute.Robots {
  const base = getAppBaseUrl();
  const allow = [
    "/",
    "/@",
    "/atlas",
    "/api/v1/projects",
    "/api/openapi.json",
    "/llms.txt",
    "/llms-full.txt",
  ];
  const disallow = [
    "/studio",
    "/onboarding",
    "/sign-in",
    "/gate",
    "/api/ai",
    "/api/auth",
    "/api/invites",
    "/api/me",
    "/api/migrate",
    "/api/sync",
    "/mcp",
  ];
  return {
    rules: [
      ...["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Claude-SearchBot", "Googlebot", "Applebot", "Bingbot", "*"].map(
        (userAgent) => ({ userAgent, allow, disallow }),
      ),
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
