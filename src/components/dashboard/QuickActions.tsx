import { ArrowRight, Bot, FolderOpen, History, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
const actions = [
  {
    title: "Prompt Studio",
    description: "Create optimized prompts",
    icon: Sparkles,
    href:"/dashboard/prompt-studio"
  },
  {
    title: "AI Chat",
    description: "Talk with AI",
    icon: Bot,
    href:"/chat"
  },
  // {
  //   title: "Categories",
  //   description: "Manage your prompts",
  //   icon: FolderOpen,
  //   href:"/dashboard/prompt-studio"
  // },
  {
    title: "History",
    description: "View saved prompts",
    icon: History,
    href:"/history"
  },
];

export default function QuickActionsSection() {
  return (
    
    <section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 py-8 md:grid-cols-2 lg:grid-cols-3">
      {actions.map((action) => {
        const Icon = action.icon;

        return (
          <Link key={action.title} href={action.href}>
          <Card
            key={action.title}
            className="group cursor-pointer border-slate-800 bg-slate-900 text-white transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10"
          >
            <CardHeader className="space-y-4">
              <Icon className="h-9 w-9 text-blue-500 transition-transform duration-300 group-hover:scale-110" />

              <CardTitle className="flex items-center justify-between">
                {action.title}

                <ArrowRight className="h-4 w-4 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
              </CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-sm leading-6 text-muted-foreground">
                {action.description}
              </p>
            </CardContent>
          </Card>
          </Link>
        );
      })}
    </section>

  );
}
