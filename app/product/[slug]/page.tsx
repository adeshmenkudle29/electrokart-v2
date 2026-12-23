import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getProductBySlug, getAllProductSlugs } from "@/lib/products";
import { SITE_URL, SITE_NAME, jsonLd } from "@/lib/site";
import ProductDetailClient from "./ProductDetailClient";

type Props = { params: Promise<{ slug: string }> };

// Product pages that already exist are built ahead of time (fast + good for Google).
// New products added later are built the first time someone opens them.
export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

function buildDescription(p: {
  name: string;
  description: string;
  category: string;
  price: number;
}) {
  const text = (p.description || "").replace(/\s+/g, " ").trim();
  if (text.length >= 40) {
    return text.length > 155 ? `${text.slice(0, 152).trimEnd()}...` : text;
  }
  return `Buy ${p.name} online in India. ${p.category ? `${p.category}. ` : ""}Price ₹${p.price.toLocaleString("en-IN")}. Fast dispatch from ${SITE_NAME}.`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: "Product not found", robots: { index: false, follow: false } };
  }

  const description = buildDescription(product);
  const path = `/product/${product.slug}`;

  return {
    title: product.name,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      url: path,
      title: product.name,
      description,
      images: product.images.slice(0, 1).map((url) => ({ url, alt: product.name })),
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description,
      images: product.images.slice(0, 1),
    },
  };
}

async function ProductContent({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  const url = `${SITE_URL}/product/${product.slug}`;

  // Helps Google show price and stock in search results.
  // No star rating is included on purpose: add it only when you have real reviews.
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    description: buildDescription(product),
    sku: product.sku,
    mpn: product.mpn && product.mpn !== "N/A" ? product.mpn : undefined,
    brand: product.brand ? { "@type": "Brand", name: product.brand } : undefined,
    category: product.category || undefined,
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "INR",
      price: Number(product.price).toFixed(2),
      availability: product.in_stock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: SITE_NAME },
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${SITE_URL}/shop` },
      { "@type": "ListItem", position: 3, name: product.name, item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd) }}
      />
      <ProductDetailClient product={product} />
    </>
  );
}

export default function ProductPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center text-xs font-bold text-gray-500">
          Loading product details...
        </div>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}
