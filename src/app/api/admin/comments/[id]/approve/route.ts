import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase";

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json().catch(() => ({}));
  if (body.password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admin = createAdminClient();
  const { error } = await admin
    .from("comments")
    .update({ approved: true })
    .eq("id", params.id);

  if (error) return NextResponse.json({ error: "Failed to approve" }, { status: 500 });
  return NextResponse.json({ success: true });
}
