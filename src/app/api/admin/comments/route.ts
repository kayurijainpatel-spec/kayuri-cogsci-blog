import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase";

function checkAuth(req: NextRequest) {
  const pw = req.nextUrl.searchParams.get("password");
  return pw === process.env.ADMIN_PASSWORD;
}

export async function GET(req: NextRequest) {
  if (!checkAuth(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const admin = createAdminClient();
  const { data, error } = await admin
    .from("comments")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  return NextResponse.json({ comments: data });
}
