import { getLocale, getTranslations } from "next-intl/server";
import { getPosts, getCategories, getCities } from "@/lib/data";
import PostCard from "@/components/shared/PostCard";
import { Link } from "@/i18n/navigation";

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; city?: string }>;
}) {
  const { category, city } = await searchParams;
  const locale = await getLocale();
  const tCommon = await getTranslations("common");
  const categories = getCategories();
  const cities = getCities();

  const allPosts = getPosts({
    categorySlug: category,
    citySlug: city,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-white">{tCommon("blog")}</h1>

      {/* Filters */}
      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/blog"
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            !category && !city
              ? "bg-amber-400 text-gray-900"
              : "bg-gray-800 text-gray-300 hover:bg-gray-700"
          }`}
        >
          {tCommon("allPosts")}
        </Link>
        {cities.map((c) => (
          <Link
            key={c.slug}
            href={`/blog?city=${c.slug}`}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              city === c.slug
                ? "bg-amber-400 text-gray-900"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            {c.name[locale] ?? c.name.ko}
          </Link>
        ))}
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/blog?category=${cat.slug}`}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              category === cat.slug
                ? "bg-amber-400 text-gray-900"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            {cat.icon} {cat.name[locale] ?? cat.name.ko}
          </Link>
        ))}
      </div>

      {allPosts.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {allPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="mt-10 text-gray-500">{tCommon("noPostsYet")}</p>
      )}
    </div>
  );
}
