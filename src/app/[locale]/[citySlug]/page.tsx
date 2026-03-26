import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { getCityBySlug, getCategoriesForCity, getPosts } from "@/lib/data";
import Image from "next/image";
import PostCard from "@/components/shared/PostCard";
import CTASection from "@/components/shared/CTASection";
import { Link } from "@/i18n/navigation";

export default async function CityPage({
  params,
}: {
  params: Promise<{ citySlug: string }>;
}) {
  const { citySlug } = await params;
  const locale = await getLocale();
  const t = await getTranslations("city");
  const tCommon = await getTranslations("common");

  const city = getCityBySlug(citySlug);
  if (!city) notFound();

  const cityCategories = getCategoriesForCity(citySlug);

  return (
    <>
      {/* Hero */}
      <section className="relative flex h-72 items-end overflow-hidden bg-gray-800 sm:h-80">
        <Image
          src={city.heroImage}
          alt={city.name[locale] ?? city.name.ko}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-white sm:text-5xl">
            {t("tourIn", { city: city.name[locale] ?? city.name.ko })}
          </h1>
          <p className="mt-3 max-w-2xl text-gray-300">
            {city.description[locale] ?? city.description.ko}
          </p>
        </div>
      </section>

      {/* CTA */}
      <CTASection />

      {/* Category Sections */}
      {cityCategories.map((category) => {
        const categoryPosts = getPosts({
          citySlug,
          categorySlug: category.slug,
          limit: 4,
        });

        return (
          <section key={category.id} className="py-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">
                  <span className="mr-2">{category.icon}</span>
                  {category.name[locale] ?? category.name.ko}
                </h2>
                {categoryPosts.length > 0 && (
                  <Link
                    href={`/${citySlug}/${category.slug}`}
                    className="text-sm font-medium text-amber-400 hover:text-amber-300"
                  >
                    {tCommon("allPosts")} →
                  </Link>
                )}
              </div>

              {categoryPosts.length > 0 ? (
                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {categoryPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              ) : (
                <p className="mt-6 text-sm text-gray-500">
                  {tCommon("noPostsYet")}
                </p>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}
