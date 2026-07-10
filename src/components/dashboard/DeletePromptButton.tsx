"use client";

import axios from "axios";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface DeletePromptButtonProps {
  id: string;
}

export default function DeletePromptButton({
  id,
}: DeletePromptButtonProps) {
  const router = useRouter();

  const handleDelete = async () => {
    try {
      await axios.delete(`/api/prompts/${id}`);

      toast.success("Prompt deleted successfully!");

      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete prompt.");
    }
  };

  return (
    <Button
      size="sm"
      variant="destructive"
      onClick={handleDelete}
    >
      <Trash2 className="mr-2 h-4 w-4" />
      Delete
    </Button>
  );
}