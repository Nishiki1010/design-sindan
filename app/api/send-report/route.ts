import { NextRequest, NextResponse } from "next/server";
import { buildReportHtml } from "@/lib/email";
import type { DiagnosisResponse } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, companyName, result } = body as {
      email: string;
      companyName: string;
      result: DiagnosisResponse;
    };

    if (!email || !companyName || !result) {
      return NextResponse.json(
        { error: "必須項目が不足しています" },
        { status: 400 }
      );
    }

    const html = buildReportHtml(result, companyName);

    // Send email via Resend
    const resendKey = process.env.RESEND_API_KEY;
    if (!resendKey || resendKey === "your-resend-api-key-here") {
      // Development mode: log instead of sending
      console.log("=== Email Report (dev mode) ===");
      console.log(`To: ${email}`);
      console.log(`Subject: 【ロゴ診断AI】${companyName}様の診断レポート`);
      console.log("HTML length:", html.length);
      return NextResponse.json({ success: true, mode: "dev" });
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "ロゴ診断AI <noreply@yourdomain.com>",
        to: [email],
        subject: `【ロゴ診断AI】${companyName}様の診断レポート`,
        html,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("Resend error:", err);
      return NextResponse.json(
        { error: "メール送信に失敗しました" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Send report error:", error);
    return NextResponse.json(
      { error: "メール送信中にエラーが発生しました" },
      { status: 500 }
    );
  }
}
