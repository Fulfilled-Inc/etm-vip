import { NextRequest, NextResponse } from "next/server";
import { getPostBySlug } from "@/lib/data";

// Phase 2: View counter API
// In production, this would write to a database.
// For now, we use an in-memory store (resets on server restart).
const viewCounts = new Map<string, number>();

export async function POST(request: NextRequest) {
  const body = await request.json();
  const slug = body?.slug;

  if (!slug || typeof slug !== "string") {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  }

  const post = getPostBySlug(slug);
  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  const current = viewCounts.get(slug) ?? post.viewCount;
  viewCounts.set(slug, current + 1);

  return NextResponse.json({ viewCount: current + 1 });
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");

  if (!slug) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  }

  const post = getPostBySlug(slug);
  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  const count = viewCounts.get(slug) ?? post.viewCount;
  return NextResponse.json({ viewCount: count });
}
