import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          error: "Unauthorized",
        },
        {
          status: 401,
        },
      );
    }
    const body = await req.json();
    console.log(body);
    const { idea, generatedPrompt, tone, model, length } = body;
    console.log({
      idea,
      generatedPrompt,
      model,
      tone,
      length,
    });
    const prompt = await prisma.prompt.create({
      data: {
        idea,
        generatedPrompt,
        model,
        tone,
        length,
        userId: session.user.id,
      },
    });

    return NextResponse.json(prompt);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to save prompt",
      },
      {
        status: 500,
      },
    );
  }
}

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const prompts = await prisma.prompt.findMany({
      where: {
        userId: session.user.id,
      },

      orderBy: {
        createdAt: "desc",
      },
    });
    return NextResponse.json(prompts);
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      {
        error: "Failed to fetch the prompts",
      },
      {
        status: 500,
      },
    );
  }
}
