import { Code2, HelpCircle, Menu, Plus, Sparkles, Trash2, User } from "lucide-react";

import type { UserProfile } from "@/types";
import { ThemeToggle } from "./theme-toggle";

interface ChatHeaderProps {
  onOpenMenu: () => void;
  currentUser: UserProfile;
  onOpenLogin: () => void;
  onNewChat: () => void;
  onOpenPython: () => void;
  hasMessages?: boolean;
  onClearChat?: () => void;
}

export function ChatHeader({
  onOpenMenu,
  currentUser,
  onOpenLogin,
  onNewChat,
  onOpenPython,
  hasMessages = false,
  onClearChat,
}: ChatHeaderProps) {
  return (
    <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border px-4 py-3 sm:flex sm:justify-between sm:px-6 bg-card/60 backdrop-blur-xs">
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          aria-label="Open menu"
          onClick={onOpenMenu}
          className="grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-accent md:hidden"
        >
          <Menu className="size-5" />
        </button>
        <div>
          <h1 className="truncate text-sm sm:text-base font-semibold text-foreground flex items-center gap-2">
            Nexo AI Chatbot
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
              <Sparkles className="size-3" />
              Gemini 3.8
            </span>
          </h1>
        </div>

        {/* Mobile current user indicator */}
        <button
          type="button"
          onClick={onOpenLogin}
          aria-label="Open profile"
          className="ml-1 md:hidden"
        >
          {currentUser.avatarUrl ? (
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.name}
              className="size-7 rounded-full object-cover border border-border"
            />
          ) : (
            <div className="grid size-7 place-items-center rounded-full bg-gradient-accent text-accent-foreground-on-teal text-xs font-semibold">
              {currentUser.name.charAt(0)}
            </div>
          )}
        </button>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {/* Python Version Button */}
        <button
          type="button"
          onClick={onOpenPython}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 text-xs sm:text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 transition-colors"
          title="View and download complete Python code"
        >
          <Code2 className="size-4" />
          <span className="hidden sm:inline">Python Version</span>
          <span className="sm:hidden">Python</span>
        </button>

        {/* New Chat Button */}
        <button
          type="button"
          onClick={onNewChat}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-gradient-accent px-3 text-xs sm:text-sm font-medium text-accent-foreground-on-teal transition-opacity hover:opacity-90"
        >
          <Plus className="size-4" />
          <span className="hidden sm:inline">New Chat</span>
        </button>

        {hasMessages && onClearChat && (
          <button
            type="button"
            onClick={onClearChat}
            title="Clear current messages"
            className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
          >
            <Trash2 className="size-4" />
          </button>
        )}

        {/* Current User Pill / Login Trigger */}
        <button
          type="button"
          onClick={onOpenLogin}
          className="hidden sm:inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground hover:bg-accent transition-colors"
          title="Click to switch user or login"
        >
          {currentUser.avatarUrl ? (
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.name}
              className="size-5 rounded-full object-cover"
            />
          ) : (
            <User className="size-3.5 text-primary" />
          )}
          <span className="max-w-28 truncate">{currentUser.name}</span>
        </button>

        <ThemeToggle />
      </div>
    </header>
  );
}
