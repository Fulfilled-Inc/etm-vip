import { getSiteSettings } from "@/lib/data";
import type { FAQ, Post, City, Category } from "@/types";

const BASE_URL = "https://www.etmvip.com";

export function generateOrganizationJsonLd() {
  const settings = getSiteSettings();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.siteName,
    url: settings.contact.website,
    logo: `${BASE_URL}/logo.png`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: settings.contact.phone,
      email: settings.contact.email,
      contactType: "customer service",
    },
    sameAs: [
      settings.socialLinks.facebook,
      settings.socialLinks.instagram,
      settings.socialLinks.youtube,
    ].filter(Boolean),
  };
}

export function generateWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ETM VIP",
    url: BASE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${BASE_URL}/ko/blog?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function generateFAQPageJsonLd(faqs: FAQ[], locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question[locale] ?? faq.question.ko,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer[locale] ?? faq.answer.ko,
      },
    })),
  };
}

export function generateBlogPostingJsonLd(
  post: Post,
  locale: string,
  city?: City,
  category?: Category
) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title[locale] ?? post.title.ko,
    description: post.excerpt[locale] ?? post.excerpt.ko,
    image: `${BASE_URL}${post.thumbnail}`,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "ETM VIP",
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/logo.png`,
      },
    },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BASE_URL}/${locale}/post/${post.slug}`,
    },
    ...(category && {
      articleSection: category.name[locale] ?? category.name.ko,
    }),
    ...(city && {
      about: {
        "@type": "Place",
        name: city.name[locale] ?? city.name.ko,
      },
    }),
    interactionStatistic: {
      "@type": "InteractionCounter",
      interactionType: "https://schema.org/ReadAction",
      userInteractionCount: post.viewCount,
    },
  };
}

export function generateBreadcrumbJsonLd(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${BASE_URL}${item.url}`,
    })),
  };
}
