import Link from "next/link";
import { FileText } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import ViewPromptDialog from "./ViewPromptDialog";
import DeletePromptButton from "./DeletePromptButton";

export default async function RecentPrompts() {
  const session = await auth();

  if (!session?.user?.id) {
    return null;
  }

  const prompts = await prisma.prompt.findMany({
    where: {
      userId: session.user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 5,
  });

  return (
    <Card className="mx-auto mt-8 max-w-7xl border-slate-800 bg-slate-900 text-white">
      <CardHeader>
        <CardTitle>Recent Prompts</CardTitle>
      </CardHeader>

      {prompts.length === 0 ? (
        <CardContent className="flex flex-col items-center py-12 text-center">
          <FileText className="mb-4 h-12 w-12 text-blue-500" />

          <h3 className="text-xl font-semibold">
            No prompts yet
          </h3>

          <p className="mt-2 text-muted-foreground">
            Start creating your first AI prompt.
          </p>

          <Link href="/dashboard/prompt-studio">
            <Button className="mt-6">
              Create Prompt
            </Button>
          </Link>
        </CardContent>
      ) : (
        <CardContent className="space-y-4">
          {prompts.map((prompt) => (
            <div
              key={prompt.id}
              className="rounded-lg border border-slate-800 bg-slate-950 p-5 transition hover:border-blue-500"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-white">
                    {prompt.idea}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-400">
                    {prompt.generatedPrompt}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    {prompt.model} • {prompt.tone} • {prompt.length}
                  </p>

                  <p className="mt-1 text-xs text-slate-600">
                    {formatDistanceToNow(
                      new Date(prompt.createdAt),
                      {
                        addSuffix: true,
                      }
                    )}
                  </p>
                </div>

                <div className="flex gap-2">
                  <ViewPromptDialog
                    idea={prompt.idea}
                    prompt={prompt.generatedPrompt}
                  />

                  <DeletePromptButton id={prompt.id} />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      )}
    </Card>
  );
}