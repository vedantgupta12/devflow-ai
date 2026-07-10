import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Save } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
interface GeneratedPromptProps {
  prompt: string;
  idea: string;
  model: string;
  tone: string;
  length: string;
}
export default function GeneratedPrompt({
  prompt,
  idea,
  model,
  tone,
  length,
}: GeneratedPromptProps) {
  const handleSave = async () => {
    if (!prompt) {
      toast.error("Generate a Prompt first.");
      return;
    }
    try {
      await axios.post("/api/prompts", {
        idea,
        generatedPrompt: prompt,
        model,
        tone,
        length,
      });
       toast.success("Prompt saved successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to save the prompt");
    }
  };
  const handleCopy = async () => {
  if (!prompt) {
    toast.error("Generate a prompt first.");
    return;
  }

  await navigator.clipboard.writeText(prompt);

  toast.success("Copied to clipboard!");
};

  return (
    <Card className=" w-full bg-slate-900 p-6 text-white">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Generated Prompt</CardTitle>
      </CardHeader>

      <CardContent className="flex h-full flex-col">
        <div className="min-h-[420px] rounded-lg border border-dashed border-slate-700 bg-slate-800 p-4">
          {prompt ? (
            <pre className="whitespace-pre-wrap text-sm leading-7 text-white">
              {prompt}
            </pre>
          ) : (
            <p className="text-sm text-slate-400">
              Your generated prompt will appear here after you click{" "}
              <span className="font-medium text-white">"Generate Prompt"</span>.
            </p>
          )}
        </div>

        <div className="mt-6 flex gap-4">
          <Button onClick={handleCopy} className="flex-1 bg-white text-black hover:bg-slate-300">
            <Copy className="mr-2 h-4 w-4" />
            Copy
          </Button>

          <Button
            onClick={handleSave}
            className="flex-1 bg-blue-600 hover:bg-blue-700"
          >
            <Save className="mr-2 h-4 w-4" />
            Save
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
