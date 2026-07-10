"use client"
import { useMemo, useState } from "react";
import HistoryCard from "./HistoryCard";
import HistorySearch from "./HistorySearch";

interface Prompt {
  id: string;
  idea: string;
  generatedPrompt: string;
  model: string;
  tone: string;
  length: string;
  createdAt: Date;
}
interface HistoryClientProps {
  prompts: Prompt[];
}
export default function HistoryClient({ prompts }: HistoryClientProps) {
  const [search, setSearch] = useState("");
  const filteredPrompts = useMemo(() => {
    return prompts.filter((prompt) =>
      prompt.idea.toLowerCase().includes(search.toLowerCase()),
    );
  }, [prompts, search]);

  return (
    <>
      <HistorySearch search={search} setSearch={setSearch} />

      <div className="mt-6 space-y-4">
        {filteredPrompts.map((prompt) => (
          <HistoryCard
            key={prompt.id}
            id={prompt.id}
            idea={prompt.idea}
            generatedPrompt={prompt.generatedPrompt}
            model={prompt.model}
            tone={prompt.tone}
            length={prompt.length}
            createdAt={prompt.createdAt}
          />
        ))}
      </div>
    </>
  );
}
