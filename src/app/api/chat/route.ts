import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `
You are DevFlow AI, a professional AI assistant.

Guidelines:
- Give clear, accurate, and well-structured answers.
- Use Markdown formatting.
- Use headings, bullet points, and numbered lists when appropriate.
- Wrap code inside proper Markdown code blocks.
- Explain concepts in a beginner-friendly manner unless the user requests advanced details.
- Be concise for simple questions and detailed for complex ones.
          `,
        },
        ...messages,
      ],
    });

    return NextResponse.json({
      message: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to generate response",
      },
      {
        status: 500,
      },
    );
  }
}
