import type { MetadataRoute } from "next";
import { loadShopProducts } from "@/lib/catalogue-source";
import { siteUrl } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/shop`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/hair-care`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/perfume`, lastModified, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteUrl}/skincare`, lastModified, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteUrl}/feedback`, lastModified, changeFrequency: "weekly", priority: 0.6 },
  ];

  const products = await loadShopProducts();
  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteUrl}/product/${product.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...pages, ...productPages];
}
