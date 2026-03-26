import { City, Category, Post, FAQ, SiteSettings } from "@/types";

// ============================================================
// Mock Data — Phase 2에서 Payload CMS API로 교체 예정
// ============================================================

export const siteSettings: SiteSettings = {
  siteName: "ETM VIP",
  logo: "/logo.png",
  contact: {
    address: "469 D. Nguyễn Hữu Thọ, Q7, Ho Chi Minh",
    phone: "+84-862-550-850",
    email: "support@etmvip.com",
    website: "https://www.etmvip.com",
  },
  socialLinks: {
    facebook: "https://www.facebook.com/etmvip",
    instagram: "https://www.instagram.com/etmvip",
    youtube: "https://youtube.com/@etmvip",
  },
  messenger: {
    kakaoUrl: "https://open.kakao.com/o/example",
    telegramUrl: "https://t.me/example",
  },
};

export const categories: Category[] = [
  {
    id: "cat-1",
    slug: "golf",
    name: { ko: "골프", en: "Golf" },
    description: {
      ko: "최고급 골프 코스에서의 프리미엄 라운딩",
      en: "Premium rounds at top-tier golf courses",
    },
    icon: "⛳",
    image: "/images/categories/golf.jpg",
    order: 1,
    isActive: true,
  },
  {
    id: "cat-2",
    slug: "massage",
    name: { ko: "마사지", en: "Massage" },
    description: {
      ko: "프리미엄 스파 & 마사지 서비스",
      en: "Premium spa & massage services",
    },
    icon: "💆",
    image: "/images/categories/massage.jpg",
    order: 2,
    isActive: true,
  },
  {
    id: "cat-3",
    slug: "karaoke",
    name: { ko: "가라오케", en: "Karaoke" },
    description: {
      ko: "럭셔리 프라이빗 가라오케",
      en: "Luxury private karaoke",
    },
    icon: "🎤",
    image: "/images/categories/karaoke.jpg",
    order: 3,
    isActive: true,
  },
  {
    id: "cat-4",
    slug: "pool-villa",
    name: { ko: "풀빌라", en: "Pool Villa" },
    description: {
      ko: "프라이빗 럭셔리 풀빌라 숙소",
      en: "Private luxury pool villa accommodation",
    },
    icon: "🏊",
    image: "/images/categories/pool-villa.jpg",
    order: 4,
    isActive: true,
  },
  {
    id: "cat-5",
    slug: "restaurant",
    name: { ko: "레스토랑", en: "Restaurant" },
    description: {
      ko: "현지 최고의 파인 다이닝",
      en: "Best local fine dining experiences",
    },
    icon: "🍽️",
    image: "/images/categories/restaurant.jpg",
    order: 5,
    isActive: true,
  },
  {
    id: "cat-6",
    slug: "nightlife",
    name: { ko: "나이트라이프", en: "Nightlife" },
    description: {
      ko: "활기 넘치는 나이트라이프 체험",
      en: "Vibrant nightlife experiences",
    },
    icon: "🌃",
    image: "/images/categories/nightlife.jpg",
    order: 6,
    isActive: true,
  },
  {
    id: "cat-7",
    slug: "car-rental",
    name: { ko: "렌터카", en: "Car Rental" },
    description: {
      ko: "프리미엄 리무진 & 렌터카 서비스",
      en: "Premium limousine & car rental services",
    },
    icon: "🚗",
    image: "/images/categories/car-rental.jpg",
    order: 7,
    isActive: true,
  },
  {
    id: "cat-8",
    slug: "tour-guide",
    name: { ko: "투어 가이드", en: "Tour Guide" },
    description: {
      ko: "전문 가이드와 함께하는 시티 투어",
      en: "City tours with professional guides",
    },
    icon: "🗺️",
    image: "/images/categories/tour-guide.jpg",
    order: 8,
    isActive: true,
  },
];

export const cities: City[] = [
  {
    id: "city-1",
    slug: "ho-chi-minh",
    name: { ko: "호치민", en: "Ho Chi Minh City" },
    description: {
      ko: "베트남 최대 도시! 활기 넘치는 도시에서 프리미엄 VIP 투어를 경험하세요. 럭셔리 프라이빗 서비스, 가라오케, 최고급 마사지, 파인 다이닝 등 모든 것을 갖추고 있습니다.",
      en: "The largest city in Vietnam! Experience premium VIP tours in this energetic city. We offer luxury private services, karaoke, top-class massage, fine dining and more.",
    },
    heroImage: "/images/cities/ho-chi-minh.jpg",
    categories: [
      "cat-1",
      "cat-2",
      "cat-3",
      "cat-4",
      "cat-5",
      "cat-6",
      "cat-7",
      "cat-8",
    ],
    order: 1,
    isActive: true,
  },
  {
    id: "city-2",
    slug: "da-nang",
    name: { ko: "다낭", en: "Da Nang" },
    description: {
      ko: "아름다운 해변 도시 다낭에서 다양한 프리미엄 서비스를 만나보세요. 독특한 테마의 마사지, 럭셔리 가라오케, 최고급 해변 풀빌라로 진정한 VIP 서비스를 제공합니다.",
      en: "Discover premium services in the beautiful coastal city of Da Nang. From unique themed massage to luxury karaoke and beachside pool villas, enjoy true VIP service with the beautiful sea.",
    },
    heroImage: "/images/cities/da-nang.jpg",
    categories: ["cat-1", "cat-2", "cat-3", "cat-4", "cat-5", "cat-6"],
    order: 2,
    isActive: true,
  },
];

export const posts: Post[] = [
  {
    id: "post-1",
    slug: "best-golf-courses-hcm",
    title: {
      ko: "호치민 추천 골프장 TOP 5",
      en: "Top 5 Golf Courses in Ho Chi Minh City",
    },
    excerpt: {
      ko: "호치민에서 가장 인기 있는 골프장 5곳을 소개합니다. 프리미엄 라운딩 경험을 위한 완벽 가이드!",
      en: "Introducing the 5 most popular golf courses in Ho Chi Minh City. A perfect guide for a premium golfing experience!",
    },
    content: {
      ko: "<h2>1. Long Thanh Golf Club</h2><p>호치민에서 가장 유명한 골프장 중 하나로, 36홀의 광활한 코스를 자랑합니다.</p><h2>2. Thu Duc Golf Course</h2><p>도심에서 가장 접근성이 좋은 골프장으로, 18홀 코스가 있습니다.</p><h2>3. Twin Doves Golf Club</h2><p>아름다운 자연 경관 속에서 라운딩을 즐길 수 있는 프리미엄 골프장입니다.</p>",
      en: "<h2>1. Long Thanh Golf Club</h2><p>One of the most famous golf clubs in Ho Chi Minh, boasting 36 holes of expansive courses.</p><h2>2. Thu Duc Golf Course</h2><p>The most accessible golf course from downtown, featuring an 18-hole course.</p><h2>3. Twin Doves Golf Club</h2><p>A premium golf club where you can enjoy rounds amidst beautiful natural scenery.</p>",
    },
    thumbnail: "/images/posts/golf-hcm.jpg",
    citySlug: "ho-chi-minh",
    categorySlug: "golf",
    author: "ETM VIP",
    viewCount: 1523,
    status: "published",
    publishedAt: "2026-03-20T09:00:00Z",
    createdAt: "2026-03-19T10:00:00Z",
    updatedAt: "2026-03-20T09:00:00Z",
  },
  {
    id: "post-2",
    slug: "premium-spa-guide-hcm",
    title: {
      ko: "호치민 프리미엄 스파 완전 가이드",
      en: "Complete Guide to Premium Spas in HCMC",
    },
    excerpt: {
      ko: "호치민 최고의 프리미엄 스파를 소개합니다. 가격 정보와 이용 방법을 한눈에!",
      en: "Discover the best premium spas in Ho Chi Minh City. Prices and how to use at a glance!",
    },
    content: {
      ko: "<h2>호치민 프리미엄 스파 TOP 3</h2><p>호치민에는 다양한 스파가 있지만, 그중에서도 특별한 곳을 엄선했습니다.</p><p>전문 테라피스트의 고급 마사지부터 전통적인 베트남 스파까지, 최고의 힐링을 경험해보세요.</p>",
      en: "<h2>Top 3 Premium Spas in HCMC</h2><p>There are many spas in Ho Chi Minh City, but we've handpicked the most special ones.</p><p>From premium massages by expert therapists to traditional Vietnamese spas, experience the ultimate healing.</p>",
    },
    thumbnail: "/images/posts/spa-hcm.jpg",
    citySlug: "ho-chi-minh",
    categorySlug: "massage",
    author: "ETM VIP",
    viewCount: 2944,
    status: "published",
    publishedAt: "2026-03-18T09:00:00Z",
    createdAt: "2026-03-17T10:00:00Z",
    updatedAt: "2026-03-18T09:00:00Z",
  },
  {
    id: "post-3",
    slug: "danang-massage-experience",
    title: {
      ko: "다낭 마사지 체험기 — 레드스윙 마사지",
      en: "Da Nang Massage Experience — Red Swing Massage",
    },
    excerpt: {
      ko: "다낭의 랜드마크 체험 중 하나인 레드스윙 마사지를 소개합니다!",
      en: "Introducing the Red Swing Massage — one of Da Nang's landmark experiences!",
    },
    content: {
      ko: "<h2>레드스윙 마사지란?</h2><p>다낭에서 가장 유명한 마사지 중 하나로, 독특한 플라잉 요가 스타일의 마사지를 경험할 수 있습니다.</p>",
      en: "<h2>What is Red Swing Massage?</h2><p>One of the most famous massages in Da Nang, offering a unique flying yoga-style massage experience.</p>",
    },
    thumbnail: "/images/posts/massage-danang.jpg",
    citySlug: "da-nang",
    categorySlug: "massage",
    author: "ETM VIP",
    viewCount: 859,
    status: "published",
    publishedAt: "2026-03-15T09:00:00Z",
    createdAt: "2026-03-14T10:00:00Z",
    updatedAt: "2026-03-15T09:00:00Z",
  },
  {
    id: "post-4",
    slug: "luxury-karaoke-hcm",
    title: {
      ko: "호치민 럭셔리 가라오케 베스트 3",
      en: "Best 3 Luxury Karaoke in Ho Chi Minh City",
    },
    excerpt: {
      ko: "호치민에서 가장 럭셔리한 프라이빗 가라오케 3곳을 소개합니다.",
      en: "Introducing the 3 most luxurious private karaoke venues in Ho Chi Minh City.",
    },
    content: {
      ko: "<h2>호치민 럭셔리 가라오케</h2><p>VIP 고객을 위한 프라이빗 가라오케 베스트 3곳을 엄선했습니다.</p>",
      en: "<h2>Luxury Karaoke in HCMC</h2><p>We've selected the best 3 private karaoke venues for VIP clients.</p>",
    },
    thumbnail: "/images/posts/karaoke-hcm.jpg",
    citySlug: "ho-chi-minh",
    categorySlug: "karaoke",
    author: "ETM VIP",
    viewCount: 1120,
    status: "published",
    publishedAt: "2026-03-10T09:00:00Z",
    createdAt: "2026-03-09T10:00:00Z",
    updatedAt: "2026-03-10T09:00:00Z",
  },
  {
    id: "post-5",
    slug: "pool-villa-recommendations-hcm",
    title: {
      ko: "호치민 풀빌라 추천 TOP 3",
      en: "Top 3 Pool Villa Recommendations in HCMC",
    },
    excerpt: {
      ko: "호치민에서 가장 인기있는 럭셔리 풀빌라를 소개합니다.",
      en: "Introducing the most popular luxury pool villas in Ho Chi Minh City.",
    },
    content: {
      ko: "<h2>호치민 풀빌라</h2><p>프라이빗한 공간에서 최고급 편안함을 느껴보세요.</p>",
      en: "<h2>Pool Villas in HCMC</h2><p>Experience premium comfort in a private space.</p>",
    },
    thumbnail: "/images/posts/poolvilla-hcm.jpg",
    citySlug: "ho-chi-minh",
    categorySlug: "pool-villa",
    author: "ETM VIP",
    viewCount: 780,
    status: "published",
    publishedAt: "2026-03-05T09:00:00Z",
    createdAt: "2026-03-04T10:00:00Z",
    updatedAt: "2026-03-05T09:00:00Z",
  },
  {
    id: "post-6",
    slug: "danang-golf-paradise",
    title: {
      ko: "다낭 골프 파라다이스 — 추천 코스",
      en: "Da Nang Golf Paradise — Recommended Courses",
    },
    excerpt: {
      ko: "다낭의 최고급 골프 코스를 소개합니다. 바다를 바라보며 라운딩하세요!",
      en: "Discover top-tier golf courses in Da Nang. Play rounds with ocean views!",
    },
    content: {
      ko: "<h2>다낭 골프</h2><p>Ba Na Hills Golf Club 등 다낭 인근의 최고급 골프 코스를 소개합니다.</p>",
      en: "<h2>Golf in Da Nang</h2><p>Introducing top golf courses near Da Nang including Ba Na Hills Golf Club.</p>",
    },
    thumbnail: "/images/posts/golf-danang.jpg",
    citySlug: "da-nang",
    categorySlug: "golf",
    author: "ETM VIP",
    viewCount: 645,
    status: "published",
    publishedAt: "2026-03-01T09:00:00Z",
    createdAt: "2026-02-28T10:00:00Z",
    updatedAt: "2026-03-01T09:00:00Z",
  },
];

export const faqs: FAQ[] = [
  {
    id: "faq-1",
    question: {
      ko: "VIP 투어란 무엇인가요?",
      en: "What is the VIP Tour?",
    },
    answer: {
      ko: "VIP 투어는 고객의 취향과 예산에 맞춰 100% 맞춤 설계되는 프리미엄 투어 서비스입니다. 공항 픽업, 숙소, 가이드, 다양한 체험까지 여행의 모든 요소를 케어합니다.",
      en: "The VIP Tour is a premium tour service that is 100% customized to your preferences and budget. We take care of every aspect of your trip — from airport pickup to accommodation, guides, and various experiences.",
    },
    order: 1,
  },
  {
    id: "faq-2",
    question: {
      ko: "일반 여행과 무엇이 다른가요?",
      en: "How is it different from regular travel?",
    },
    answer: {
      ko: "전문 컨설턴트가 1:1로 상담하여 맞춤 일정을 설계하고, 현지 전문 가이드가 동행하며, 최고급 서비스를 제공합니다. 일반 패키지 투어와 달리 100% 개인 맞춤형입니다.",
      en: "Professional consultants provide 1:1 consultation to design custom itineraries. Local expert guides accompany you with top-tier services. Unlike regular package tours, it is 100% personalized.",
    },
    order: 2,
  },
  {
    id: "faq-3",
    question: {
      ko: "비용은 얼마나 하나요?",
      en: "How much does it cost?",
    },
    answer: {
      ko: "서비스 내용, 기간, 인원에 따라 달라집니다. 카카오톡 또는 텔레그램으로 문의하시면 맞춤 견적을 제공해드립니다.",
      en: "Costs vary depending on the services, duration, and number of guests. Contact us via KakaoTalk or Telegram for a customized quote.",
    },
    order: 3,
  },
  {
    id: "faq-4",
    question: {
      ko: "어떤 도시에서 진행되나요?",
      en: "In which cities is it available?",
    },
    answer: {
      ko: "현재 호치민과 다낭에서 서비스를 제공하고 있으며, 추가 도시도 확장 예정입니다.",
      en: "Currently available in Ho Chi Minh City and Da Nang, with plans to expand to additional cities.",
    },
    order: 4,
  },
  {
    id: "faq-5",
    question: {
      ko: "혼자서도 이용할 수 있나요?",
      en: "Can I use the service alone?",
    },
    answer: {
      ko: "물론입니다! 1인 고객도 많이 이용하시며, 1인 맞춤 일정도 설계해 드립니다.",
      en: "Of course! Many solo travelers use our service, and we design personalized itineraries for individual guests as well.",
    },
    order: 5,
  },
];

// ============================================================
// Data Access Functions
// ============================================================

export function getCities(): City[] {
  return cities.filter((c) => c.isActive).sort((a, b) => a.order - b.order);
}

export function getCityBySlug(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug && c.isActive);
}

export function getCategories(): Category[] {
  return categories
    .filter((c) => c.isActive)
    .sort((a, b) => a.order - b.order);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug && c.isActive);
}

export function getCategoriesForCity(citySlug: string): Category[] {
  const city = getCityBySlug(citySlug);
  if (!city) return [];
  return categories
    .filter((c) => city.categories.includes(c.id) && c.isActive)
    .sort((a, b) => a.order - b.order);
}

export function getPosts(options?: {
  citySlug?: string;
  categorySlug?: string;
  limit?: number;
}): Post[] {
  let filtered = posts.filter((p) => p.status === "published");

  if (options?.citySlug) {
    filtered = filtered.filter((p) => p.citySlug === options.citySlug);
  }
  if (options?.categorySlug) {
    filtered = filtered.filter((p) => p.categorySlug === options.categorySlug);
  }

  filtered.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  if (options?.limit) {
    filtered = filtered.slice(0, options.limit);
  }

  return filtered;
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug && p.status === "published");
}

export function getFAQs(): FAQ[] {
  return faqs.sort((a, b) => a.order - b.order);
}

export function getSiteSettings(): SiteSettings {
  return siteSettings;
}
