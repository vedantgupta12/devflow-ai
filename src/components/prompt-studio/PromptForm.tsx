"use client";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import axios from "axios";
import { useState } from "react";

interface PromptFormProps {
  idea: string;
  setIdea: React.Dispatch<React.SetStateAction<string>>;

  model: string;
  setModel: React.Dispatch<React.SetStateAction<string>>;

  tone: string;
  setTone: React.Dispatch<React.SetStateAction<string>>;

  length: string;
  setLength: React.Dispatch<React.SetStateAction<string>>;

  onGenerate: (prompt: string) => void;
}
export default function PromptForm({
  idea,
  setIdea,
  model,
  setModel,
  tone,
  setTone,
  length,
  setLength,
  onGenerate,
}: PromptFormProps) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(true);

      
      const res = await axios.post("/api/generate", {
        idea,
        model,
        tone,
        length,
      });

      onGenerate(res.data.prompt);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  const tones = ["Professional", "Creative", "Friendly", "Technical"];

  const lengths = ["Short", "Medium", "Long"];

  const models = ["Gemini 2.5 Flash", "Gemini 2.5 Pro"];

  return (
    <Card className="mx-auto w-full max-w-3xl bg-slate-900 p-6 text-white">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Prompt Studio</h2>
          <p className="mt-1 text-sm text-slate-400">
            Describe your idea and let AI generate the perfect prompt.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="prompt">Describe your idea</Label>

          <Textarea
            id="prompt"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Example: Create a landing page for a fintech startup..."
            className="min-h-36 bg-slate-800 text-white placeholder:text-slate-400"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>AI Model</Label>

            <Select value={model} onValueChange={setModel}>
              <SelectTrigger>
                <SelectValue placeholder="Select Model" />
              </SelectTrigger>

              <SelectContent>
                {models.map((model) => (
                  <SelectItem key={model} value={model}>
                    {model}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Tone</Label>

            <Select value={tone} onValueChange={setTone}>
              <SelectTrigger>
                <SelectValue placeholder="Select Tone" />
              </SelectTrigger>

              <SelectContent>
                {tones.map((tone) => (
                  <SelectItem key={tone} value={tone}>
                    {tone}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Length</Label>

          <Select value={length} onValueChange={setLength}>
            <SelectTrigger>
              <SelectValue placeholder="Select Length" />
            </SelectTrigger>

            <SelectContent>
              {lengths.map((length) => (
                <SelectItem key={length} value={length}>
                  {length}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button
          disabled={loading}
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700"
        >
          {loading ? "Generating.." : "Generate Prompt"}
        </Button>
      </form>
    </Card>
  );
}
