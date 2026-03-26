export interface City {
  id: string;
  slug: string;
  name: Record<string, string>;
  description: Record<string, string>;
  heroImage: string;
  categories: string[]; // category ids
  order: number;
  isActive: boolean;
}

export interface Category {
  id: string;
  slug: string;
  name: Record<string, string>;
  description: Record<string, string>;
  icon: string;
  image: string;
  order: number;
  isActive: boolean;
}

export interface Post {
  id: string;
  slug: string;
  title: Record<string, string>;
  excerpt: Record<string, string>;
  content: Record<string, string>;
  thumbnail: string;
  citySlug: string;
  categorySlug: string;
  author: string;
  viewCount: number;
  status: "draft" | "published" | "archived";
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
  seo?: {
    title?: string;
    description?: string;
    ogImage?: string;
  };
}

export interface FAQ {
  id: string;
  question: Record<string, string>;
  answer: Record<string, string>;
  order: number;
}

export interface SiteSettings {
  siteName: string;
  logo: string;
  contact: {
    address: string;
    phone: string;
    email: string;
    website: string;
  };
  socialLinks: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
  };
  messenger: {
    kakaoUrl: string;
    telegramUrl: string;
  };
}
