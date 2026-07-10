"use client";
import PromptForm from "@/components/prompt-studio/PromptForm";
import GeneratedPrompt from "@/components/prompt-studio/GeneratedPrompt";
import { useState } from "react";

export default function PromptStudioPage() {
  const [idea, setIdea] = useState("");
  const [model, setModel] = useState("Gemini 2.5 Flash");
  const [tone, setTone] = useState("Professional");
  const [length, setLength] = useState("Medium");

  const [generatedPrompt, setGeneratedPrompt] = useState("");
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl space-y-8">
        <div>
          <h1 className="text-4xl font-bold">Prompt Studio</h1>
          <p className="mt-2 text-slate-400">
            Generate optimized AI prompts using Gemini.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-2">
          <PromptForm
            idea={idea}
            setIdea={setIdea}
            model={model}
            setModel={setModel}
            tone={tone}
            setTone={setTone}
            length={length}
            setLength={setLength}
            onGenerate={setGeneratedPrompt}
          />
          <GeneratedPrompt
            prompt={generatedPrompt}
            idea={idea}
            model={model}
            tone={tone}
            length={length}
          />
        </div>
      </div>
    </main>
  );
}
