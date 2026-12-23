import { cacheLife } from "next/cache";
import { supabase, FALLBACK_PRODUCTS, type ProductItem } from "@/lib/supabase";

// Turns a raw database row into the ProductItem shape the pages expect.
function normalize(row: any): ProductItem {
  return {
    ...row,
    price: Number(row.price),
    images:
      Array.isArray(row.images) && row.images.length > 0
        ? row.images
        : FALLBACK_PRODUCTS[0].images,
    highlights: Array.isArray(row.highlights) ? row.highlights : [],
    tags: row.tags ?? "",
    brand: row.brand ?? "",
    mpn: row.mpn ?? "N/A",
    category: row.category ?? "",
    description: row.description ?? "",
  };
}

// One product by its URL slug. Results are cached for a few minutes on the server.
// The built-in sample products are only used when the database does not have the slug.
export async function getProductBySlug(slug: string): Promise<ProductItem | null> {
  "use cache";
  cacheLife("minutes");

  if (supabase) {
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();
    if (data) return normalize(data);
  }

  return FALLBACK_PRODUCTS.find((p) => p.slug === slug) ?? null;
}

// Slugs that are pre-built when you run `next build`. Next.js needs at least one.
export async function getAllProductSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("minutes");

  if (supabase) {
    const { data } = await supabase
      .from("products")
      .select("slug")
      .order("created_at", { ascending: false })
      .limit(500);
    const slugs = (data || []).map((r: { slug: string }) => r.slug).filter(Boolean);
    if (slugs.length > 0) return slugs;
  }

  return FALLBACK_PRODUCTS.map((p) => p.slug);
}
