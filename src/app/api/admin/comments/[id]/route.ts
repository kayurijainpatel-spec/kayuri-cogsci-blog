import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase";

async function checkAuth(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  return body.password === process.env.ADMIN_PASSWORD;
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  if (!(await checkAuth(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admin = createAdminClient();
  const { error } = await admin.from("comments").delete().eq("id", params.id);
  if (error) return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  return NextResponse.json({ success: true });
}
