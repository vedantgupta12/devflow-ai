"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Copy } from "lucide-react";
import { toast } from "sonner";
interface ViewPromptDialogProps {
  idea: string;
  prompt: string;
}

export default function ViewPromptDialog({
  idea,
  prompt,
}: ViewPromptDialogProps) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      toast.success("Prompt copied to clipboard!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to copy prompt.");
    }
  };
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline" className=" text-black hover:transition hover:scale-105 ">
          View
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl bg-slate-900 text-white">
        <DialogHeader>
          <DialogTitle>{idea}</DialogTitle>
        </DialogHeader>
        <div className="mt-4 max-h-[500px] overflow-y-auto rounded-lg bg-slate-950 p-4">
          <pre className="whitespace-pre-wrap text-sm leading-7">{prompt}</pre>
          <div className="mt-6 flex justify-end">
            <Button onClick={handleCopy}>
              <Copy className="mr-2 h-4 w-4" />
              Copy Prompt
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
