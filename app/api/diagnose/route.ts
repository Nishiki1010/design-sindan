import { NextRequest, NextResponse } from "next/server";
import { diagnoseLogo } from "@/lib/claude";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("image") as File | null;
    const companyName = formData.get("companyName") as string;
    const industry = formData.get("industry") as string;

    if (!file || !companyName || !industry) {
      return NextResponse.json(
        { error: "必須項目が不足しています" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const base64 = Buffer.from(bytes).toString("base64");
    const mimeType = file.type || "image/png";

    const result = await diagnoseLogo(base64, mimeType, companyName, industry);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Diagnosis error:", error);
    return NextResponse.json(
      { error: "診断中にエラーが発生しました。もう一度お試しください。" },
      { status: 500 }
    );
  }
}
