import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { getPostBySlug, getPosts, getCityBySlug, getCategoryBySlug } from "@/lib/data";
import { formatDate, formatViewCount } from "@/lib/utils";
import { generateBlogPostingJsonLd, generateBreadcrumbJsonLd } from "@/lib/jsonld";
import JsonLd from "@/components/shared/JsonLd";
import ViewCounter from "@/components/shared/ViewCounter";
import { Eye, ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import PostCard from "@/components/shared/PostCard";
import CTASection from "@/components/shared/CTASection";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ postSlug: string }>;
}): Promise<Metadata> {
  const { postSlug } = await params;
  const locale = await getLocale();
  const post = getPostBySlug(postSlug);

  if (!post) return {};

  const title = post.title[locale] ?? post.title.ko;
  const description = post.excerpt[locale] ?? post.excerpt.ko;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: `/api/og?title=${encodeURIComponent(title)}&subtitle=${encodeURIComponent(post.excerpt[locale] ?? post.excerpt.ko)}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ postSlug: string }>;
}) {
  const { postSlug } = await params;
  const locale = await getLocale();
  const tCommon = await getTranslations("common");

  const post = getPostBySlug(postSlug);
  if (!post) notFound();

  const city = getCityBySlug(post.citySlug);
  const category = getCategoryBySlug(post.categorySlug);

  // Related posts: same city or category, exclude current
  const relatedPosts = getPosts({ citySlug: post.citySlug, limit: 4 }).filter(
    (p) => p.id !== post.id
  );

  const breadcrumbs = [
    { name: "Home", url: `/${locale}` },
    { name: "Blog", url: `/${locale}/blog` },
    { name: post.title[locale] ?? post.title.ko, url: `/${locale}/post/${post.slug}` },
  ];

  return (
    <>
      <JsonLd data={generateBlogPostingJsonLd(post, locale, city, category)} />
      <JsonLd data={generateBreadcrumbJsonLd(breadcrumbs)} />
      <ViewCounter slug={post.slug} />
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Back */}
        <Link
          href="/blog"
          className="mb-6 inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          {tCommon("backToList")}
        </Link>

        {/* Hero image */}
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-gray-800">
          <Image
            src={post.thumbnail}
            alt={post.title[locale] ?? post.title.ko}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Meta */}
        <div className="mt-8">
          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400">
            {city && (
              <Link
                href={`/${city.slug}`}
                className="rounded-full bg-gray-800 px-3 py-1 text-xs font-medium text-amber-400 hover:bg-gray-700"
              >
                {city.name[locale] ?? city.name.ko}
              </Link>
            )}
            {category && (
              <span className="rounded-full bg-gray-800 px-3 py-1 text-xs font-medium text-gray-300">
                {category.icon} {category.name[locale] ?? category.name.ko}
              </span>
            )}
            <span>{formatDate(post.publishedAt, locale)}</span>
            <span className="flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" />
              {formatViewCount(post.viewCount)} {tCommon("viewCount")}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            {post.title[locale] ?? post.title.ko}
          </h1>
        </div>

        {/* Content */}
        <div
          className="prose prose-invert prose-amber mt-10 max-w-none prose-headings:text-white prose-p:text-gray-300 prose-a:text-amber-400 prose-strong:text-white"
          dangerouslySetInnerHTML={{
            __html: post.content[locale] ?? post.content.ko,
          }}
        />
      </article>

      {/* CTA */}
      <CTASection />

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-white">관련 게시글</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
