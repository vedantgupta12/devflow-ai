import ChatWindow from "@/components/chat/ChatWindow";

export default function ChatPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl space-y-8">
        <div>
          <h1 className="text-4xl font-bold">AI Chat</h1>

          <p className="mt-2 text-slate-400">
            Chat with AI powered by Groq.
          </p>
        </div>

        <ChatWindow />
      </div>
    </main>
  );
}