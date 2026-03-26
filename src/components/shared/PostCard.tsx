import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Post } from "@/types";
import { formatDate, formatViewCount } from "@/lib/utils";
import { Eye } from "lucide-react";
import Image from "next/image";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const locale = useLocale();

  return (
    <Link
      href={`/post/${post.slug}`}
      className="group block overflow-hidden rounded-2xl border border-white/10 bg-gray-900/50 transition-all hover:border-amber-400/30 hover:bg-gray-900/80"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-800">
        <Image
          src={post.thumbnail}
          alt={post.title[locale] ?? post.title.ko}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="line-clamp-2 text-lg font-semibold text-white group-hover:text-amber-400 transition-colors">
          {post.title[locale] ?? post.title.ko}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-gray-400">
          {post.excerpt[locale] ?? post.excerpt.ko}
        </p>
        <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
          <span>{formatDate(post.publishedAt, locale)}</span>
          <span className="flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" />
            {formatViewCount(post.viewCount)}
          </span>
        </div>
      </div>
    </Link>
  );
}
