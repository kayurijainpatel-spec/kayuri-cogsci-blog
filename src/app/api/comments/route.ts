import { NextRequest, NextResponse } from "next/server";
import { createAdminClient, supabase } from "@/lib/supabase";

// GET /api/comments?slug=<slug> — returns approved comments for a post
export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug");
  if (!slug) {
    return NextResponse.json({ error: "slug is required" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("comments")
    .select("id, author_name, body, created_at")
    .eq("post_slug", slug)
    .eq("approved", true)
    .order("created_at", { ascending: true });

  if (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch comments" }, { status: 500 });
  }

  return NextResponse.json({ comments: data });
}

// POST /api/comments — submit a new comment (pending approval)
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { post_slug, author_name, author_email, body: commentBody } = body;

  if (!post_slug || !author_name || !author_email || !commentBody) {
    return NextResponse.json({ error: "All fields are required" }, { status: 400 });
  }

  if (commentBody.length < 10 || commentBody.length > 2000) {
    return NextResponse.json(
      { error: "Comment must be between 10 and 2000 characters" },
      { status: 400 }
    );
  }

  const admin = createAdminClient();
  const { error } = await admin.from("comments").insert({
    post_slug,
    author_name: author_name.trim(),
    author_email: author_email.toLowerCase().trim(),
    body: commentBody.trim(),
    approved: false,
  });

  if (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to save comment" }, { status: 500 });
  }

  return NextResponse.json({ success: true }, { status: 201 });
}
