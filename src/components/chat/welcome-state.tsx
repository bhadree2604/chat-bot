import {
  BarChart3,
  Code2,
  FileText,
  ImageIcon,
  LogIn,
  PenLine,
  Search,
  Sparkles,
} from "lucide-react";

import { SuggestionCard, type Suggestion } from "./suggestion-card";

interface WelcomeStateProps {
  userName?: string;
  onOpenLogin?: () => void;
  onSelectPrompt?: (prompt: string) => void;
}

const suggestions: (Omit<Suggestion, "onClick"> & { prompt: string })[] = [
  {
    title: "Write Copy",
    description: "Craft compelling copy for ads and emails",
    icon: PenLine,
    prompt:
      "Write compelling and high-converting marketing copy for a new productivity app launch.",
  },
  {
    title: "Image Generation",
    description: "Design custom visuals with AI",
    icon: ImageIcon,
    prompt:
      "Describe detailed creative prompts for generating high-quality modern 3D UI illustrations.",
  },
  {
    title: "Research",
    description: "Quickly gather and summarize info",
    icon: Search,
    prompt:
      "Provide a comprehensive research summary on the latest breakthroughs in AI LLMs and agents.",
  },
  {
    title: "Generate Article",
    description: "Write articles on any topic instantly",
    icon: FileText,
    prompt:
      "Write an engaging, well-structured article on how full-stack developers are adopting AI tools in 2026.",
  },
  {
    title: "Data Analytics",
    description: "Analyze data with AI-driven insights",
    icon: BarChart3,
    prompt:
      "Explain how to perform user cohort analysis in Python using pandas with code examples.",
  },
  {
    title: "Generate Code",
    description: "Produce accurate code fast",
    icon: Code2,
    prompt:
      "Write a complete Python script with Google GenAI SDK to build a conversational chatbot with memory.",
  },
];

export function WelcomeState({
  userName = "User",
  onOpenLogin,
  onSelectPrompt,
}: WelcomeStateProps) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-8 sm:px-6">
      <div className="flex flex-col items-center text-center">
        <div className="relative">
          <span className="grid size-16 place-items-center rounded-2xl bg-gradient-accent text-accent-foreground-on-teal shadow-lg shadow-primary/20">
            <Sparkles className="size-8" />
          </span>
        </div>

        {/* User Session Badge */}
        <div className="mt-4 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-0.5 text-xs font-medium text-primary">
            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Logged in as {userName}
          </span>
          {onOpenLogin && (
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors underline-offset-2 hover:underline"
            >
              <LogIn className="size-3" />
              Switch / Edit
            </button>
          )}
        </div>

        {/* Greeting near the welcome with person's login name */}
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Welcome,{" "}
          <span className="bg-gradient-accent bg-clip-text text-transparent">{userName}</span>
        </h2>
        <p className="mt-2 max-w-sm text-xs text-muted-foreground sm:text-sm">
          Start by writing a task below, and Nexo AI will do the rest for you.
          <br />
          Not sure where to start? Pick a suggested prompt:
        </p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
        {suggestions.map((s) => (
          <SuggestionCard
            key={s.title}
            title={s.title}
            description={s.description}
            icon={s.icon}
            onClick={() => onSelectPrompt?.(s.prompt)}
          />
        ))}
      </div>
    </div>
  );
}
