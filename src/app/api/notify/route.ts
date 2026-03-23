import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// POST /api/notify — called manually or from a deploy hook to notify subscribers of a new post
// Body: { title, excerpt, slug, secret }
export async function POST(req: NextRequest) {
  const { title, excerpt, slug, secret } = await req.json();

  // Simple shared-secret auth so only you can call this
  if (secret !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!title || !slug) {
    return NextResponse.json({ error: "title and slug are required" }, { status: 400 });
  }

  const admin = createAdminClient();
  const { data: subscribers, error } = await admin
    .from("subscribers")
    .select("email");

  if (error || !subscribers) {
    return NextResponse.json({ error: "Failed to fetch subscribers" }, { status: 500 });
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://kayuricogsci.ai";
  const postUrl = `${siteUrl}/blog/${slug}`;

  const results = await Promise.allSettled(
    subscribers.map((sub) =>
      resend.emails.send({
        from: "Kayuri <hello@kayuricogsci.ai>",
        to: sub.email,
        subject: `New essay: ${title}`,
        html: `
          <div style="font-family: Georgia, serif; max-width: 520px; margin: 0 auto; color: #1a1a2e;">
            <p style="font-size: 13px; color: #7c6fcd; text-transform: uppercase; letter-spacing: 0.05em;">New essay</p>
            <h1 style="font-size: 24px; font-weight: normal; margin: 8px 0 12px;">${title}</h1>
            ${excerpt ? `<p style="color: #5a5a7a; line-height: 1.6;">${excerpt}</p>` : ""}
            <a href="${postUrl}" style="display: inline-block; margin-top: 16px; background: #7c6fcd; color: white; padding: 10px 22px; border-radius: 999px; text-decoration: none; font-family: system-ui; font-size: 14px;">Read the essay →</a>
            <hr style="margin: 32px 0; border: none; border-top: 1px solid #f0ebe0;" />
            <p style="font-size: 12px; color: #aaa; font-family: system-ui;">You're receiving this because you subscribed at kayuricogsci.ai.<br/>
            To unsubscribe, reply to this email.</p>
          </div>
        `,
      })
    )
  );

  const sent = results.filter((r) => r.status === "fulfilled").length;
  const failed = results.filter((r) => r.status === "rejected").length;

  return NextResponse.json({ sent, failed });
}
