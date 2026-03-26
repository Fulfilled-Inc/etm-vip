import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import {
  getCityBySlug,
  getCategoryBySlug,
  getPosts,
} from "@/lib/data";
import PostCard from "@/components/shared/PostCard";
import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ citySlug: string; categorySlug: string }>;
}) {
  const { citySlug, categorySlug } = await params;
  const locale = await getLocale();
  const tCommon = await getTranslations("common");

  const city = getCityBySlug(citySlug);
  const category = getCategoryBySlug(categorySlug);
  if (!city || !category) notFound();

  const categoryPosts = getPosts({ citySlug, categorySlug });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Back link */}
      <Link
        href={`/${citySlug}`}
        className="mb-6 inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        {city.name[locale] ?? city.name.ko}
      </Link>

      <h1 className="text-3xl font-bold text-white">
        <span className="mr-2">{category.icon}</span>
        {category.name[locale] ?? category.name.ko} —{" "}
        {city.name[locale] ?? city.name.ko}
      </h1>
      <p className="mt-2 text-gray-400">
        {category.description[locale] ?? category.description.ko}
      </p>

      {categoryPosts.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categoryPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="mt-10 text-gray-500">{tCommon("noPostsYet")}</p>
      )}
    </div>
  );
}
