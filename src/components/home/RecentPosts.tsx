import { useTranslations } from "next-intl";
import { getPosts } from "@/lib/data";
import PostCard from "@/components/shared/PostCard";
import { Link } from "@/i18n/navigation";

export default function RecentPosts() {
  const t = useTranslations("home");
  const recentPosts = getPosts({ limit: 6 });

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold text-white">
            {t("recentPostsTitle")}
          </h2>
          <Link
            href="/blog"
            className="text-sm font-medium text-amber-400 hover:text-amber-300"
          >
            {useTranslations("common")("allPosts")} →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recentPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
