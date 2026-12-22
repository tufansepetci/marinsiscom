import type { MetadataRoute } from "next";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { products, services, projects } from "@/db/schema";
import { TURKEY_MARINAS, MARINA_SERVICES } from "@/lib/marinas";
import { YACHT_BRANDS } from "@/lib/yacht-brands";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://marinsis.com").replace(/\/$/, "");
  const now = new Date();

  const [allProducts, allServices, allProjects] = await Promise.all([
    db.select({ slug: products.slug }).from(products).where(eq(products.status, "active")),
    db.select({ slug: services.slug }).from(services).where(eq(services.status, "active")),
    db.select({ slug: projects.slug }).from(projects).where(eq(projects.status, "active")),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/urunler`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/hizmetlerimiz`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/marinalar`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/yat-markalari`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/kaptan-ve-konsiyerj`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/projelerimiz`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/galeri`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/teklif-al`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/hakkimizda`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/iletisim`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  const yachtBrandRoutes: MetadataRoute.Sitemap = YACHT_BRANDS.map((b) => ({
    url: `${baseUrl}/yat-markalari/${b.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const productRoutes: MetadataRoute.Sitemap = allProducts.map((p) => ({
    url: `${baseUrl}/urunler/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = allServices.map((s) => ({
    url: `${baseUrl}/hizmetlerimiz/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const projectRoutes: MetadataRoute.Sitemap = allProjects.map((p) => ({
    url: `${baseUrl}/projelerimiz/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const marinaHubRoutes: MetadataRoute.Sitemap = TURKEY_MARINAS.map((m) => ({
    url: `${baseUrl}/marinalar/${m.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const marinaServiceRoutes: MetadataRoute.Sitemap = [];
  for (const m of TURKEY_MARINAS) {
    for (const s of MARINA_SERVICES) {
      marinaServiceRoutes.push({
        url: `${baseUrl}/marinalar/${m.slug}/${s.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.85,
      });
    }
  }

  return [
    ...staticRoutes,
    ...yachtBrandRoutes,
    ...productRoutes,
    ...serviceRoutes,
    ...projectRoutes,
    ...marinaHubRoutes,
    ...marinaServiceRoutes,
  ];
}
