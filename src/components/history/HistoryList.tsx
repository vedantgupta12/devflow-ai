import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import HistoryClient from "./HistoryClient";

export default async function HistoryList() {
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
  });

  if (prompts.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-700 p-12 text-center">
        <h2 className="text-2xl font-semibold">No prompts yet</h2>

        <p className="mt-2 text-slate-400">
          Generate your first prompt to see it here.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-slate-400">
          {prompts.length} Prompt{prompts.length !== 1 && "s"}
        </p>
      </div>

      <HistoryClient prompts={prompts} />
    </>
  );
}