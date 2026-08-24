import { BarChart3, Code2, FileText, ImageIcon, PenLine, Search } from "lucide-react";

import { SuggestionCard, type Suggestion } from "./suggestion-card";

const suggestions: Suggestion[] = [
  { title: "Write Copy", description: "Craft compelling copy for ads and emails", icon: PenLine },
  { title: "Image Generation", description: "Design custom visuals with AI", icon: ImageIcon },
  { title: "Research", description: "Quickly gather and summarize info", icon: Search },
  { title: "Generate Article", description: "Write articles on any topic instantly", icon: FileText },
  { title: "Data Analytics", description: "Analyze data with AI-driven insights", icon: BarChart3 },
  { title: "Generate Code", description: "Produce accurate code fast", icon: Code2 },
];

export function WelcomeState() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-8 sm:px-6">
      <div className="flex flex-col items-center text-center">
        <span className="size-16 rounded-full bg-gradient-accent" />
        <h2 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">Welcome, Maya</h2>
        <p className="mt-2 max-w-sm text-xs text-muted-foreground sm:text-sm">
          Start by writing a task, and chat will do the rest for you.
          <br />
          Not sure where to start?
        </p>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-3">
        {suggestions.map((s) => (
          <SuggestionCard key={s.title} {...s} />
        ))}
      </div>
    </div>
  );
}
