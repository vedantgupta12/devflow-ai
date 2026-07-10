"use client";

import axios from "axios";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useState, useEffect, useRef } from "react";
import { Copy, Check } from "lucide-react";
import { toast } from "sonner";
interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello! How can i help you today. Ask me anything about programming, AI or software development.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
const handleCopy = async (text: string, index: number) => {
  try {
    await navigator.clipboard.writeText(text);

    setCopiedIndex(index);
    toast.success("Copied to clipboard!");

    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  } catch {
    toast.error("Failed to copy.");
  }
};
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);
  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);

    setInput("");
    setLoading(true);

    try {
      const conversation = [...messages, userMessage].slice(-20).map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const res = await axios.post("/api/chat", {
        messages: conversation,
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: res.data.message,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex h-[calc(100vh-150px)] flex-col">
    
      <div className="flex-1 overflow-y-auto px-6 py-8">
        <div className="mx-auto max-w-5xl">
          {messages.map((message, index) => (
            <div key={index} className="mb-10">
              {message.role === "user" ? (
                <div className="text-right">
                  <p className="mb-2 text-sm font-medium text-slate-500">You</p>

                  <div className="ml-auto w-fit max-w-3xl text-left">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {message.content}
                    </ReactMarkdown>
                  </div>
                </div>
              ) : (
              <div>
  <div className="mb-4 flex items-center justify-between">
    <h2 className="text-lg font-semibold text-white">
      DevFlow AI
    </h2>

    <button
      onClick={() => handleCopy(message.content, index)}
      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-slate-800 hover:text-white"
    >
      {copiedIndex === index ? (
        <>
          <Check size={16} />
          Copied
        </>
      ) : (
        <>
          <Copy size={16} />
          Copy
        </>
      )}
    </button>
  </div>

  <div className="prose prose-invert max-w-none leading-8">
    <ReactMarkdown remarkPlugins={[remarkGfm]}>
      {message.content}
    </ReactMarkdown>
  </div>
</div>
              )}

              <hr className="mt-10 border-slate-800" />
            </div>
          ))}

          {loading && (
            <div className="mb-10">
              <h2 className="mb-4 text-lg font-semibold text-white">
                DevFlow AI
              </h2>

              <p className="animate-pulse text-slate-400">Thinking...</p>

              <hr className="mt-10 border-slate-800" />
            </div>
          )}

          <div ref={bottomRef}  className="h-1"/>
        </div>
      </div>

 
      <div className="border-t border-slate-800 bg-slate-950 px-6 py-5">
        <div className="mx-auto flex max-w-5xl gap-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask anything..."
            className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-5 py-4 text-white outline-none transition focus:border-blue-500"
          />

          <button
            onClick={handleSend}
            disabled={loading}
            className="rounded-xl bg-blue-600 px-8 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Thinking..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}
