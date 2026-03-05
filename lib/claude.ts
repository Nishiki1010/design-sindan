import { GoogleGenAI } from "@google/genai";
import { buildDiagnosisPrompt } from "./prompt";
import type { DiagnosisResponse } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function diagnoseLogo(
  imageBase64: string,
  mimeType: string,
  companyName: string,
  industry: string
): Promise<DiagnosisResponse> {
  const prompt = buildDiagnosisPrompt(companyName, industry);

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        role: "user",
        parts: [
          {
            inlineData: {
              mimeType,
              data: imageBase64,
            },
          },
          {
            text: prompt,
          },
        ],
      },
    ],
  });

  const text = response.text ?? "";

  // Extract JSON from response (handle markdown code blocks)
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Failed to parse diagnosis response");
  }

  return JSON.parse(jsonMatch[0]) as DiagnosisResponse;
}
