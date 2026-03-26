import type { MetadataRoute } from "next";
import { getCities, getCategories, getPosts } from "@/lib/data";
import { locales } from "@/i18n/config";

const BASE_URL = "https://www.etmvip.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  // Home pages
  for (const locale of locales) {
    entries.push({
      url: `${BASE_URL}/${locale}`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    });
  }

  // City pages
  const cities = getCities();
  for (const city of cities) {
    for (const locale of locales) {
      entries.push({
        url: `${BASE_URL}/${locale}/${city.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  // Category pages
  const categories = getCategories();
  for (const city of cities) {
    for (const category of categories) {
      for (const locale of locales) {
        entries.push({
          url: `${BASE_URL}/${locale}/${city.slug}/${category.slug}`,
          lastModified: new Date(),
          changeFrequency: "weekly",
          priority: 0.7,
        });
      }
    }
  }

  // Post pages
  const posts = getPosts();
  for (const post of posts) {
    for (const locale of locales) {
      entries.push({
        url: `${BASE_URL}/${locale}/post/${post.slug}`,
        lastModified: new Date(post.updatedAt),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  // Blog & Guide
  for (const locale of locales) {
    entries.push({
      url: `${BASE_URL}/${locale}/blog`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.7,
    });
    entries.push({
      url: `${BASE_URL}/${locale}/guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    });
  }

  return entries;
}
