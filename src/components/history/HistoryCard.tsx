import ViewPromptDialog from "@/components/dashboard/ViewPromptDialog";
import DeletePromptButton from "@/components/dashboard/DeletePromptButton";
import { formatDistanceToNow } from "date-fns";

interface HistoryCardProps {
  id: string;
  idea: string;
  generatedPrompt: string;
  model: string;
  tone: string;
  length: string;
  createdAt: Date;
}

export default function HistoryCard({
  id,
  idea,
  generatedPrompt,
  model,
  tone,
  length,
  createdAt,
}: HistoryCardProps) {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900 p-5 transition hover:border-slate-700">
      <h2 className="text-lg font-semibold text-white">
        {idea}
      </h2>

      <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-400">
        {generatedPrompt}
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm text-slate-500">
          {model} • {tone} • {length}
        </div>

        <div className="text-sm text-slate-500">
          {formatDistanceToNow(new Date(createdAt), {
            addSuffix: true,
          })}
        </div>
      </div>

      <div className="mt-5 flex gap-2">
        <ViewPromptDialog
          idea={idea}
          prompt={generatedPrompt}
        />

        <DeletePromptButton id={id} />
      </div>
    </div>
  );
} 