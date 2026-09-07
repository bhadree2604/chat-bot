import type { LucideIcon } from "lucide-react";

export type Suggestion = {
  title: string;
  description: string;
  icon: LucideIcon;
  prompt?: string;
  onClick?: () => void;
};

export function SuggestionCard({ title, description, icon: Icon, onClick }: Suggestion) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col items-start gap-2 rounded-xl border border-border bg-card p-3 text-left transition-all hover:border-primary/40 hover:bg-accent/50 hover:shadow-xs sm:p-4 group cursor-pointer"
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-surface text-foreground group-hover:text-primary transition-colors">
        <Icon className="size-4" />
      </span>
      <span className="text-xs font-semibold text-card-foreground sm:text-sm">{title}</span>
      <span className="text-[11px] leading-snug text-muted-foreground sm:text-xs">
        {description}
      </span>
    </button>
  );
}
