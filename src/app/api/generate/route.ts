import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(req: NextRequest) {
  try {
    const { idea, model, tone, length } = await req.json();

    // Map UI values to actual Gemini models
    const modelMap: Record<string, string> = {
      "Gemini 2.5 Flash": "gemini-2.5-flash",
      "Gemini 2.5 Pro": "gemini-2.5-pro",
    };

    const selectedModel =
      modelMap[model] ?? "gemini-2.5-flash";

    const instruction = `
You are an expert AI Prompt Engineer.

Your job is to transform the user's idea into a professional, well-structured AI prompt.

User Idea:
"${idea}"

Instructions:
- Improve clarity while preserving the original intent.
- Use a ${tone.toLowerCase()} tone.
- Generate a ${length.toLowerCase()} prompt.
- Add relevant context and missing details where appropriate.
- Make the prompt easy for AI models to understand.
- Return ONLY the final optimized prompt.
- Do NOT explain your reasoning.
- Do NOT add markdown headings.
- Keep the response focused and concise.
`;

    const response = await ai.models.generateContent({
      model: selectedModel,
      contents: instruction,
    });

    return NextResponse.json({
      prompt: response.text,
    });
  } catch (error) {
    console.error("Gemini Error:", error);

    return NextResponse.json(
      {
        error: "Failed to generate prompt.",
      },
      {
        status: 500,
      }
    );
  }
}