import { supabase, FALLBACK_PRODUCTS, type ProductItem } from "@/lib/supabase";

export async function searchCatalogProducts(query: string): Promise<ProductItem[]> {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  let combined: ProductItem[] = [...FALLBACK_PRODUCTS];

  try {
    const localSaved: ProductItem[] = JSON.parse(
      localStorage.getItem("electrokart_products") || "[]"
    );
    if (Array.isArray(localSaved) && localSaved.length > 0) {
      combined = [...localSaved, ...combined];
    }
  } catch (_) {}

  if (supabase) {
    const pattern = `%${query.trim()}%`;
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .or(`name.ilike.${pattern},sku.ilike.${pattern},category.ilike.${pattern},slug.ilike.${pattern}`)
      .limit(12);

    if (!error && data) {
      const dbProducts: ProductItem[] = data.map((row) => ({
        ...row,
        price: Number(row.price),
        images:
          Array.isArray(row.images) && row.images.length > 0
            ? row.images
            : FALLBACK_PRODUCTS[0].images,
        highlights: Array.isArray(row.highlights) ? row.highlights : [],
      }));

      const bySlug = new Map<string, ProductItem>();
      for (const item of [...dbProducts, ...combined]) {
        if (!bySlug.has(item.slug)) bySlug.set(item.slug, item);
      }
      combined = Array.from(bySlug.values());
    }
  }

  return combined.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.slug.toLowerCase().includes(q)
  );
}