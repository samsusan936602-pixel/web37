import type { MetadataRoute } from "next";
import { products } from "@/lib/data/products";
import { siteConfig, productCategories } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const staticRoutes: string[] = [
    "",
    "shop",
    "cart",
    "checkout",
    "checkout/confirmation",
    "auth/login",
    "auth/register",
    "about",
    "contact",
    "faq",
    ...siteConfig.policyLinks.map((l) => l.href.replace("/", "")),
  ];

  const productRoutes = products.map((p) => `product/${p.slug}`);

  const allRoutes = [...staticRoutes, ...productRoutes];

  return allRoutes.map((route) => ({
    url: `${baseUrl}/${route}`.replace(/\/$/, baseUrl),
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.7,
  }));
}
