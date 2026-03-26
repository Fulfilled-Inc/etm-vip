import { getPosts } from "@/lib/data";

const BASE_URL = "https://www.etmvip.com";

export async function GET() {
  const posts = getPosts();

  const rssItems = posts
    .map(
      (post) => `
    <item>
      <title><![CDATA[${post.title.ko}]]></title>
      <link>${BASE_URL}/ko/post/${post.slug}</link>
      <guid isPermaLink="true">${BASE_URL}/ko/post/${post.slug}</guid>
      <description><![CDATA[${post.excerpt.ko}]]></description>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      <author>${post.author}</author>
    </item>`
    )
    .join("");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>ETM VIP Blog</title>
    <link>${BASE_URL}</link>
    <description>프리미엄 VIP 투어 서비스 블로그</description>
    <language>ko</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${BASE_URL}/feed.xml" rel="self" type="application/rss+xml" />${rssItems}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
