import { LOCATIONS } from "@/data/locations";
import { SERVICES } from "@/data/services";
import { BLOG_POSTS } from "@/data/blog";

export default function sitemap() {
  const baseUrl = "https://leadsgenerationservices.in";
  const currentDate = new Date();

  const staticHubs = [
    { url: baseUrl, lastModified: currentDate, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/lead-generation-services-near-me`, lastModified: currentDate, changeFrequency: "daily", priority: 0.97 },
    { url: `${baseUrl}/services`, lastModified: currentDate, changeFrequency: "weekly", priority: 0.96 },
    { url: `${baseUrl}/locations`, lastModified: currentDate, changeFrequency: "daily", priority: 0.95 },
    { url: `${baseUrl}/blog`, lastModified: currentDate, changeFrequency: "weekly", priority: 0.90 },
    { url: `${baseUrl}/html-sitemap`, lastModified: currentDate, changeFrequency: "weekly", priority: 0.70 },
  ];

  const serviceEntries = SERVICES.map((svc) => ({
    url: `${baseUrl}/services/${svc.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.95,
  }));

  const locationEntries = LOCATIONS.map((loc) => ({
    url: `${baseUrl}/locations/${loc.slug}`,
    lastModified: currentDate,
    changeFrequency: loc.regionGroup === "noida" || loc.isPrimary ? "daily" : "weekly",
    priority: loc.slug === "noida" ? 0.98 : loc.regionGroup === "noida" ? 0.92 : loc.isPrimary ? 0.88 : 0.80,
  }));

  const blogEntries = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticHubs, ...serviceEntries, ...locationEntries, ...blogEntries];
}
