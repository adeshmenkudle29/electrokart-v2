import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { supabase } from "@/lib/supabase";

// Remove any path below that does not exist as a page in your app/ folder.
const STATIC_PATHS = [
  "/",
  "/shop",
  "/pcb-manufacturing",
  "/3d-printing",
  "/custom-battery-pack",
  "/about-us",
  "/contact-us",
  "/pricing",
  "/privacy-policy",
  "/terms-of-service",
  "/shipping-policy",
  "/cancellation-refund-policy",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const entries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "daily" : "weekly",
    priority: path === "/" ? 1 : path.startsWith("/pcb") || path.startsWith("/3d") ? 0.9 : 0.6,
  }));

  // Every product in your database gets its own sitemap entry
  try {
    if (supabase) {
      const { data } = await supabase
        .from("products")
        .select("slug, created_at")
        .order("created_at", { ascending: false })
        .limit(5000);

      for (const p of data || []) {
        entries.push({
          url: `${SITE_URL}/product/${p.slug}`,
          lastModified: p.created_at ? new Date(p.created_at) : now,
          changeFrequency: "weekly",
          priority: 0.8,
        });
      }
    }
  } catch (_) {
    // If the database is unreachable the sitemap still works with the static pages
  }

  return entries;
}
