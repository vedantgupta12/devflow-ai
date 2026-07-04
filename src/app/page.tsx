import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Sparkles,
  Bot,
  FolderOpen,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex max-w-7xl flex-col items-center px-6 py-24 text-center">
        <div className="mb-6 rounded-full border border-blue-600/30 bg-blue-600/10 px-4 py-2 text-sm text-blue-400">
          ✨ AI Powered Productivity
        </div>

        <h1 className="max-w-4xl text-5xl font-extrabold leading-tight md:text-7xl">
          Build Better{" "}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            AI Prompts
          </span>{" "}
          Faster
        </h1>

        <p className="mt-8 max-w-2xl text-lg text-slate-400">
          Generate, organize and optimize prompts for ChatGPT, Claude, Gemini
          and every modern AI model from one beautiful workspace.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-5">
          <Link href="/signup">
            <Button
              size="lg"
              className="h-12 rounded-xl bg-blue-600 px-8 text-base font-semibold hover:bg-blue-700"
            >
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>

          <Link href="/login">
            <Button
              variant="ghost"
              size="lg"
              className="h-12 rounded-xl border border-slate-700 bg-slate-900 px-8 text-base text-white hover:bg-slate-300"
            >
              Login
            </Button>
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-slate-500">
          <span>⚡ Fast</span>
          <span>🔒 Secure</span>
          <span>🤖 AI Powered</span>
          <span>📚 Organized</span>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-24 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-slate-800 bg-slate-900 text-white transition hover:-translate-y-1 hover:border-blue-500">
          <CardHeader>
            <Sparkles className="h-10 w-10 text-blue-500" />
            <CardTitle className="mt-4">Prompt Studio</CardTitle>
          </CardHeader>

          <CardContent>
            Generate optimized prompts for every AI model in seconds.
          </CardContent>
        </Card>

        <Card className="border-slate-800 bg-slate-900 text-white transition hover:-translate-y-1 hover:border-blue-500">
          <CardHeader>
            <Bot className="h-10 w-10 text-blue-500" />
            <CardTitle className="mt-4">AI Chat</CardTitle>
          </CardHeader>

          <CardContent>
            Chat with AI and continuously improve your prompts.
          </CardContent>
        </Card>

        <Card className="border-slate-800 bg-slate-900 text-white transition hover:-translate-y-1 hover:border-blue-500">
          <CardHeader>
            <FolderOpen className="h-10 w-10 text-blue-500" />
            <CardTitle className="mt-4">Collections</CardTitle>
          </CardHeader>

          <CardContent>
            Organize prompts into folders for quick access.
          </CardContent>
        </Card>

        <Card className="border-slate-800 bg-slate-900 text-white transition hover:-translate-y-1 hover:border-blue-500">
          <CardHeader>
            <ShieldCheck className="h-10 w-10 text-blue-500" />
            <CardTitle className="mt-4">Secure Authentication</CardTitle>
          </CardHeader>

          <CardContent>
            Protected with Auth.js, Prisma and PostgreSQL.
          </CardContent>
        </Card>
      </section>

      <section className="mx-auto mb-20 max-w-5xl rounded-3xl border border-slate-800 bg-slate-900 p-12 text-center">
        <h2 className="text-4xl font-bold">
          Ready to level up your AI workflow?
        </h2>

        <p className="mt-4 text-slate-400">
          Join DevFlow AI and create prompts like a professional.
        </p>

        <Link href="/signup">
          <Button size="lg" className="mt-8">
            Start for Free
          </Button>
        </Link>
      </section>

      <footer className="border-t border-slate-800 py-8 text-center text-slate-500">
        © 2026 DevFlow AI • Built with Next.js, Auth.js & Prisma
      </footer>
    </main>
  );
}
