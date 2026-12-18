import { MetadataRoute } from "next";
import { AI_SERVICES } from "@/data/ai-services";
import { INDUSTRIES } from "@/data/industries";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.techomaxsolution.com";
  const lastModified = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/industries",
    "/case-studies",
    "/services",
    "/services/mobile-app-development",
    "/services/website-development",
    "/services/quality-assurance",
    "/services/product-design",
    "/technology",
    "/career",
    "/contact",
    "/ai-staffing"
  ];

  const staticSitemap: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : route.startsWith("/services") || route === "/ai-staffing" ? 0.9 : 0.8,
  }));

  const aiServiceRoutes: MetadataRoute.Sitemap = AI_SERVICES.map((service) => ({
    url: `${baseUrl}/ai-services/${service.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const industryRoutes: MetadataRoute.Sitemap = INDUSTRIES.map((industry) => ({
    url: `${baseUrl}/industries/${industry.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticSitemap, ...aiServiceRoutes, ...industryRoutes];
}
